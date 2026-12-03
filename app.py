"""Point d'entrée du portfolio NGOMA Global Tech."""
import os
from flask import Flask
from config import Config
from database import close_db, init_db
from routes.main import main_bp
from routes.api import api_bp


def create_app(test_config: dict | None = None) -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)

    if test_config:
        app.config.update(test_config)

    init_db(app.config["DATABASE_PATH"])
    app.teardown_appcontext(close_db)

    @app.context_processor
    def inject_brand():
        return {
            "brand": {
                "name": app.config["BRAND_NAME"],
                "founder": app.config["FOUNDER_NAME"],
                "founder_title": app.config["FOUNDER_TITLE"],
                "whatsapp_number": app.config["WHATSAPP_NUMBER"],
                "whatsapp_display": app.config["WHATSAPP_DISPLAY"],
                "email": app.config["CONTACT_EMAIL"],
                "location": app.config["LOCATION"],
            }
        }

    app.register_blueprint(main_bp)
    app.register_blueprint(api_bp)
    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="127.0.0.1", port=port, debug=False)
