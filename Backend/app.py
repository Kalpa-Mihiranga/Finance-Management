from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import bcrypt
import oracledb

app = Flask(__name__)
CORS(app)

# ----------------------------
# DATABASE CONNECTIONS
# ----------------------------
def get_sqlite_connection():
    return sqlite3.connect("finance.db")

def get_oracle_connection():
    # ⚠️ Update Oracle credentials if needed
    return oracledb.connect(
        user="System",
        password="0000",
        dsn="localhost:1521/XE"
    )

# ----------------------------
# USER AUTH (SQLite)
# ----------------------------
@app.route("/api/register", methods=["POST"])
def register_user():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    conn = get_sqlite_connection()
    c = conn.cursor()

    c.execute("SELECT * FROM register WHERE email=?", (email,))
    if c.fetchone():
        conn.close()
        return jsonify({"message": "Email already registered!"}), 400

    hashed_pw = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())
    c.execute(
        "INSERT INTO register (username, email, password) VALUES (?, ?, ?)",
        (username, email, hashed_pw),
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "User registered successfully!"})


@app.route("/api/login", methods=["POST"])
def login_user():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    conn = get_sqlite_connection()
    c = conn.cursor()
    c.execute("SELECT user_id, password FROM register WHERE email=?", (email,))
    user = c.fetchone()
    conn.close()

    if not user:
        return jsonify({"message": "Invalid email or password!"}), 401

    user_id, stored_pw = user
    if bcrypt.checkpw(password.encode("utf-8"), stored_pw):
        return jsonify({"message": "Login successful!", "user_id": user_id})
    else:
        return jsonify({"message": "Invalid email or password!"}), 401


@app.route("/api/income", methods=["POST"])
def add_income_dual():
    try:
        data = request.get_json()
        month = data.get("month")
        source = data.get("source")
        amount = data.get("amount")
        date_received = data.get("date_received") or data.get("date")
        notes = data.get("notes")

        # -----------------------------------
        # 1️⃣ Insert into Oracle
        # -----------------------------------
        oracle_conn = get_oracle_connection()
        oracle_cursor = oracle_conn.cursor()
        oracle_cursor.execute("""
            INSERT INTO monthly_income (month, source, amount, date_received, notes)
            VALUES (:1, :2, :3, TO_DATE(:4, 'YYYY-MM-DD'), :5)
        """, (month, source, amount, date_received, notes))
        oracle_conn.commit()
        oracle_conn.close()

        # -----------------------------------
        # 2️⃣ Insert into SQLite
        # -----------------------------------
        sqlite_conn = get_sqlite_connection()
        sqlite_cursor = sqlite_conn.cursor()
        sqlite_cursor.execute("""
            INSERT INTO monthly_income (month, source, amount, date_received, notes)
            VALUES (?, ?, ?, ?, ?)
        """, (month, source, amount, date_received, notes))
        sqlite_conn.commit()
        sqlite_conn.close()

        return jsonify({"message": "Income added to Oracle and SQLite successfully!"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ Route: Add Saving Record (Dual Insert)
@app.route("/api/savings", methods=["POST"])
def add_saving_dual():
    try:
        data = request.get_json()

        month = data.get("month")
        amount = data.get("amount")
        category = data.get("category")
        method = data.get("method")
        date_saved = data.get("date_saved")
        notes = data.get("notes")

        # ---------------------------------
        # 1️⃣ Insert into Oracle
        # ---------------------------------
        oracle_conn = get_oracle_connection()
        oracle_cursor = oracle_conn.cursor()

        oracle_cursor.execute("""
            INSERT INTO saving (month, amount, category, method, date_saved, notes)
            VALUES (:1, :2, :3, :4, TO_DATE(:5, 'YYYY-MM-DD'), :6)
        """, (month, amount, category, method, date_saved, notes))

        oracle_conn.commit()
        oracle_cursor.close()
        oracle_conn.close()

        # ---------------------------------
        # 2️⃣ Insert into SQLite
        # ---------------------------------
        sqlite_conn = get_sqlite_connection()
        sqlite_cursor = sqlite_conn.cursor()

        # Ensure table exists
        sqlite_cursor.execute("""
            CREATE TABLE IF NOT EXISTS saving (
                saving_id INTEGER PRIMARY KEY AUTOINCREMENT,
                month TEXT,
                amount REAL,
                category TEXT,
                method TEXT,
                date_saved TEXT,
                notes TEXT
            )
        """)

        # Insert into SQLite
        sqlite_cursor.execute("""
            INSERT INTO saving (month, amount, category, method, date_saved, notes)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (month, amount, category, method, date_saved, notes))

        sqlite_conn.commit()
        sqlite_cursor.close()
        sqlite_conn.close()

        return jsonify({"message": "✅ Saving added successfully to Oracle and SQLite!"})

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": str(e)}), 500


# ✅ Route: Add Expense Record (Dual Insert — Oracle + SQLite)
@app.route("/api/expenses", methods=["POST"])
def add_expenses_dual():
    try:
        data = request.get_json()
        month = data.get("month")
        category = data.get("category")
        amount = data.get("amount")
        date_spent = data.get("date_spent")
        payment_method = data.get("payment_method")
        notes = data.get("notes")

        # ---------------------------------
        # 1️⃣ Insert into Oracle
        # ---------------------------------
        oracle_conn = get_oracle_connection()
        oracle_cursor = oracle_conn.cursor()
        oracle_cursor.execute("""
            INSERT INTO expenses (month, category, amount, date_spent, payment_method, notes)
            VALUES (:1, :2, :3, TO_DATE(:4, 'YYYY-MM-DD'), :5, :6)
        """, (month, category, amount, date_spent, payment_method, notes))
        oracle_conn.commit()
        oracle_cursor.close()
        oracle_conn.close()

        # ---------------------------------
        # 2️⃣ Insert into SQLite
        # ---------------------------------
        sqlite_conn = get_sqlite_connection()
        sqlite_cursor = sqlite_conn.cursor()

        # ✅ Ensure table exists
        sqlite_cursor.execute("""
            CREATE TABLE IF NOT EXISTS expenses (
                expense_id INTEGER PRIMARY KEY AUTOINCREMENT,
                month TEXT,
                category TEXT,
                amount REAL,
                date_spent TEXT,
                payment_method TEXT,
                notes TEXT
            )
        """)

        # ✅ Insert into SQLite
        sqlite_cursor.execute("""
            INSERT INTO expenses (month, category, amount, date_spent, payment_method, notes)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (month, category, amount, date_spent, payment_method, notes))
        sqlite_conn.commit()
        sqlite_cursor.close()
        sqlite_conn.close()

        return jsonify({"message": "✅ Expense added successfully to Oracle and SQLite!"})

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": str(e)}), 500


# ----------------------------
# ---------- BUDGET API (Oracle + SQLite Compatible) ----------


@app.route("/api/budget", methods=["POST"])
def add_budget_dual():
    try:
        data = request.get_json()
        month = data.get("month")
        category = data.get("category")
        planned_amount = float(data.get("planned_amount") or 0)
        actual_amount = float(data.get("actual_amount") or 0)
        notes = data.get("notes") or ""

        # -------------------------------
        # 1️⃣ Insert into Oracle
        # -------------------------------
        try:
            oracle_conn = get_oracle_connection()
            oracle_cursor = oracle_conn.cursor()
            oracle_cursor.execute("""
                INSERT INTO budget (month, category, planned_amount, actual_amount, notes)
                VALUES (:1, :2, :3, :4, :5)
            """, (month, category, planned_amount, actual_amount, notes))
            oracle_conn.commit()
            oracle_cursor.close()
            oracle_conn.close()
        except Exception as e:
            print("⚠️ Oracle insert error:", e)

        # -------------------------------
        # 2️⃣ Insert into SQLite
        # -------------------------------
        sqlite_conn = sqlite3.connect("finance.db")
        sqlite_cursor = sqlite_conn.cursor()

        # Ensure table exists
        sqlite_cursor.execute("""
            CREATE TABLE IF NOT EXISTS budget (
                budget_id INTEGER PRIMARY KEY AUTOINCREMENT,
                month TEXT,
                category TEXT,
                planned_amount REAL,
                actual_amount REAL,
                notes TEXT
            )
        """)

        sqlite_cursor.execute("""
            INSERT INTO budget (month, category, planned_amount, actual_amount, notes)
            VALUES (?, ?, ?, ?, ?)
        """, (month, category, planned_amount, actual_amount, notes))

        sqlite_conn.commit()
        sqlite_cursor.close()
        sqlite_conn.close()

        return jsonify({"message": "✅ Budget added successfully to Oracle and SQLite!"})

    except Exception as e:
        print("❌ Budget insert error:", e)
        return jsonify({"error": str(e)}), 500




# ----------------------------
# VIEW ROUTES (Oracle)
# ----------------------------
@app.route("/api/view-income", methods=["GET"])
def view_income_oracle():
    try:
        conn = get_oracle_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT income_id, month, source, amount, date_received, notes FROM monthly_income")
        rows = cursor.fetchall()
        conn.close()
        return jsonify([
            {
                "income_id": r[0],
                "month": r[1],
                "source": r[2],
                "amount": r[3],
                "date_received": str(r[4]),
                "notes": r[5]
            } for r in rows
        ])
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ View Savings (Fetch from Oracle)
@app.route("/api/view-savings", methods=["GET"])
def view_savings_oracle():
    try:
        conn = get_oracle_connection()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT saving_id, month, amount, category, method, date_saved, notes 
            FROM saving
            ORDER BY date_saved DESC
        """)
        rows = cursor.fetchall()
        conn.close()

        # Convert rows into JSON-friendly objects
        return jsonify([
            {
                "saving_id": r[0],
                "month": r[1],
                "amount": float(r[2]),
                "category": r[3],
                "method": r[4],
                "date_saved": str(r[5]),
                "notes": r[6]
            } for r in rows
        ])

    except Exception as e:
        print("❌ Error fetching savings:", e)
        return jsonify({"error": str(e)}), 500



# ✅ View Expenses (Oracle + SQLite)
@app.route("/api/view-expenses", methods=["GET"])
def view_expenses_dual():
    try:
        results = []

        # 🔹 Oracle
        try:
            conn_oracle = get_oracle_connection()
            cur_oracle = conn_oracle.cursor()
            cur_oracle.execute("""
                SELECT expense_id, month, category, amount, date_spent, payment_method, notes FROM expenses
            """)
            for r in cur_oracle.fetchall():
                results.append({
                    "expense_id": r[0],
                    "month": r[1],
                    "category": r[2],
                    "amount": float(r[3]),
                    "date_spent": str(r[4]),
                    "payment_method": r[5],
                    "notes": r[6],
                    "source": "Oracle"
                })
            conn_oracle.close()
        except Exception as e:
            print("⚠️ Oracle fetch error:", e)

        # 🔹 SQLite
        try:
            conn_sqlite = get_sqlite_connection()
            cur_sqlite = conn_sqlite.cursor()
            cur_sqlite.execute("""
                SELECT expense_id, month, category, amount, date_spent, payment_method, notes FROM expenses
            """)
            for r in cur_sqlite.fetchall():
                results.append({
                    "expense_id": r[0],
                    "month": r[1],
                    "category": r[2],
                    "amount": float(r[3]),
                    "date_spent": r[4],
                    "payment_method": r[5],
                    "notes": r[6],
                    "source": "SQLite"
                })
            conn_sqlite.close()
        except Exception as e:
            print("⚠️ SQLite fetch error:", e)

        return jsonify(results)

    except Exception as e:
        print("❌ View expenses error:", e)
        return jsonify({"error": str(e)}), 500




# ---------- VIEW BUDGET API (Oracle + SQLite Compatible) ----------
from flask import jsonify
import sqlite3

@app.route("/api/view-budget", methods=["GET"])
def view_budget():
    try:
        # 🔹 Choose database mode
        DB_MODE = "oracle"   # or "sqlite"

        if DB_MODE == "oracle":
            # ---------- ORACLE ----------
            conn = get_oracle_connection()
            cursor = conn.cursor()
            cursor.execute("""
                SELECT budget_id, month, category, planned_amount, actual_amount, notes
                FROM budget
                ORDER BY budget_id DESC
            """)
            rows = cursor.fetchall()
            conn.close()

            data = [
                {
                    "budget_id": r[0],
                    "month": r[1],
                    "category": r[2],
                    "planned_amount": float(r[3]) if r[3] else 0,
                    "actual_amount": float(r[4]) if r[4] else 0,
                    "notes": r[5] or ""
                } for r in rows
            ]

        elif DB_MODE == "sqlite":
            # ---------- SQLITE ----------
            conn = sqlite3.connect("finance.db")
            cursor = conn.cursor()
            cursor.execute("""
                SELECT budget_id, month, category, planned_amount, actual_amount, notes
                FROM budget
                ORDER BY budget_id DESC
            """)
            rows = cursor.fetchall()
            conn.close()

            data = [
                {
                    "budget_id": r[0],
                    "month": r[1],
                    "category": r[2],
                    "planned_amount": r[3],
                    "actual_amount": r[4],
                    "notes": r[5]
                } for r in rows
            ]

        return jsonify(data)

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": str(e)}), 500



# ----------------------------
# START SERVER
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True)
