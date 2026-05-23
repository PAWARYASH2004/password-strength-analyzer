from flask import Flask, request, jsonify
from zxcvbn import zxcvbn
import sqlite3
import bcrypt

app = Flask(__name__)

def connect_db():

    conn = sqlite3.connect("database.db")

    return conn

def create_table():

    conn = connect_db()

    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS passwords (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        password_hash TEXT NOT NULL
    )
    """)

    conn.commit()

    conn.close()

@app.route('/')
def home():
    return "Password Strength Analyzer Backend Running"

if __name__ == '__main__':

    create_table()

    app.run(debug=True)