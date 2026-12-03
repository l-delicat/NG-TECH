"""API REST de prise de contact du portfolio."""
from datetime import datetime
from flask import Blueprint, jsonify, request
from database import get_db

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.route("/leads", methods=["POST"])
def create_lead():
    payload = request.get_json(silent=True) or {}
    full_name = (payload.get("full_name") or "").strip()
    company = (payload.get("company") or "").strip()
    whatsapp = (payload.get("whatsapp") or "").strip()
    service_type = (payload.get("service_type") or "Application Web").strip()
    message = (payload.get("message") or "").strip()

    if not full_name or not whatsapp:
        return jsonify({"error": "Veuillez renseigner votre nom et votre numéro WhatsApp."}), 400

    db = get_db()
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    cur = db.execute(
        """
        INSERT INTO leads (full_name, company, whatsapp, service_type, message, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
        """,
        (full_name, company, whatsapp, service_type, message, now_str),
    )
    db.commit()
    return jsonify({"id": cur.lastrowid, "status": "ok"}), 201
