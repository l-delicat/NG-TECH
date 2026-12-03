"""Configuration centrale du portfolio NGOMA Global Tech."""
import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "ngoma-global-tech-portfolio-2026")
    DATABASE_PATH = os.environ.get(
        "DATABASE_PATH", os.path.join(BASE_DIR, "portfolio.db")
    )

    BRAND_NAME = "NGOMA Global Tech"
    FOUNDER_NAME = "Delicat Ngoma Lawrence"
    FOUNDER_TITLE = "AI-Assisted Full Stack Developer"
    WHATSAPP_NUMBER = os.environ.get("WHATSAPP_NUMBER", "221774644088")
    WHATSAPP_DISPLAY = os.environ.get("WHATSAPP_DISPLAY", "+221 77 464 40 88")
    CONTACT_EMAIL = os.environ.get("CONTACT_EMAIL", "contact@ngomaglobaltech.com")
    LOCATION = os.environ.get("LOCATION", "Dakar (Sénégal) · Libreville (Gabon)")
