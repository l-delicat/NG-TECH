"""Exporte une version statique prête pour GitHub Pages dans le dossier docs/."""
import pathlib
import shutil
from app import create_app

ROOT = pathlib.Path(__file__).resolve().parent
DOCS = ROOT / "docs"


def build_static() -> None:
    if DOCS.exists():
        shutil.rmtree(DOCS)
    DOCS.mkdir(parents=True, exist_ok=True)

    app = create_app({"TESTING": True})
    client = app.test_client()

    html = client.get("/").data.decode("utf-8")
    favicon_svg = client.get("/favicon.svg").data.decode("utf-8")

    # Réécriture propre des chemins absolus Flask pour fonctionnement sous /NG-TECH/
    html = (
        html.replace('href="/favicon.svg"', 'href="./favicon.svg"')
        .replace('content="/static/', 'content="https://l-delicat.github.io/NG-TECH/static/')
        .replace('href="/static/', 'href="./static/')
        .replace('src="/static/', 'src="./static/')
        .replace('"/static/', '"./static/')
        .replace("href=\"/\"", 'href="./"')
    )

    (DOCS / "index.html").write_text(html, encoding="utf-8")
    (DOCS / "favicon.svg").write_text(favicon_svg, encoding="utf-8")
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    shutil.copytree(ROOT / "static", DOCS / "static")
    print(f"Static build generated in {DOCS}")


if __name__ == "__main__":
    build_static()
