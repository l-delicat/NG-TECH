"""Tests automatisés du portfolio modulaire NGOMA Global Tech."""
import os
import tempfile
import unittest
from app import create_app


class ModularPortfolioTestCase(unittest.TestCase):
    def setUp(self):
        self.db_fd, self.db_path = tempfile.mkstemp(suffix=".db")
        self.app = create_app({"TESTING": True, "DATABASE_PATH": self.db_path})
        self.client = self.app.test_client()

    def tearDown(self):
        os.close(self.db_fd)
        if os.path.exists(self.db_path):
            os.remove(self.db_path)

    def test_homepage_and_favicon(self):
        self.assertEqual(self.client.get("/").status_code, 200)
        self.assertEqual(self.client.get("/favicon.svg").status_code, 200)

    def test_content_requirements(self):
        html = self.client.get("/").data.decode("utf-8")
        self.assertIn("<title>NG TECH</title>", html)
        self.assertIn('id="mobileMenuBtn"', html)
        self.assertIn('id="mobileNavDrawer"', html)
        self.assertIn("AI-Assisted Full Stack Developer", html)
        self.assertIn("+221 77 464 40 88", html)
        self.assertIn("wa.me/221774644088", html)
        for proj in ["RestoDirect", "NG Shop", "DeliPay", "NG-Stream", "NGOMA QR Order", "NG-Jobs", "Dakar Shop"]:
            self.assertIn(proj, html)
        # Vérifier la présence du logo NG TECH Version A, des modules futuristes et OpenGraph
        self.assertIn("NG <em", html)
        self.assertIn("og_card_ng_tech.png", html)
        self.assertIn('id="spaceBg"', html)
        self.assertIn('id="siteHeader"', html)
        self.assertIn('id="navUnderline"', html)
        self.assertIn('id="studioShowcase"', html)
        self.assertIn('id="studioIndex"', html)
        self.assertIn('id="showcaseImg"', html)
        self.assertIn("delicat_thinkpad.webp", html)
        self.assertIn('id="archFlow"', html)
        self.assertIn('id="lightboxModal"', html)
        self.assertIn('id="simulateur"', html)
        self.assertIn("Sur devis personnalisé", html)
        # Vérifier l'absence de prix, de délai/stack dans Votre projet, de compteurs et de positionnement mobile
        self.assertNotIn("300 000 FCFA", html)
        self.assertNotIn("Délai moyen", html)
        self.assertNotIn("Stack web conseillée", html)
        self.assertNotIn("basé entre", html)
        self.assertNotIn("Langages &amp; Cœur", html)
        self.assertNotIn("5 projets", html)
        self.assertNotIn("Tous (5)", html)
        self.assertNotIn("React Native", html)
        self.assertNotIn("Frontend &amp; Mobile", html)
        # Vérifier l'absence de GitHub et de projets inventés
        self.assertNotIn("github.com", html.lower())
        self.assertNotIn("KoraGest", html)
        self.assertNotIn("Calendia", html)

    def test_lead_api(self):
        res = self.client.post(
            "/api/leads",
            json={
                "full_name": "Amadou Sow",
                "company": "Boutique Dakar",
                "whatsapp": "+221 77 123 45 67",
                "service_type": "Boutique E-commerce",
                "message": "Création boutique en ligne",
            },
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.get_json()["status"], "ok")


if __name__ == "__main__":
    unittest.main()
