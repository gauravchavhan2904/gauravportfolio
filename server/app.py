from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from urllib.parse import quote_plus
import os

app = Flask(__name__)
CORS(app)

# --- MongoDB Connection ---
username = "gaurav"  # your MongoDB Atlas username
password = quote_plus("gaurav@1122")  # safely encode special chars

MONGO_URI = f"mongodb+srv://{username}:{password}@portfolio-cluster.3e7eiif.mongodb.net/?retryWrites=true&w=majority&appName=portfolio-cluster"

try:
    client = MongoClient(MONGO_URI)
    db = client["portfolio"]
    collection = db["contacts"]
    print("✅ MongoDB connected successfully!")
except Exception as e:
    print("❌ MongoDB connection failed:", e)


# --- API Route for Contact Form ---
@app.route("/api/contact", methods=["POST"])
def contact():
    try:
        data = request.get_json()
        name = data.get("name")
        email = data.get("email")
        message = data.get("message")

        if not name or not email or not message:
            return jsonify({"success": False, "error": "Missing fields"}), 400

        contact_entry = {"name": name, "email": email, "message": message}
        collection.insert_one(contact_entry)

        return jsonify({"success": True, "message": "Message saved successfully!"}), 201

    except Exception as e:
        print("Error saving contact:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# --- Default Route ---
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Portfolio API is running ✅"})


if __name__ == "__main__":
    app.run(debug=True)
