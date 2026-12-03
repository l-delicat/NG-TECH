"""Routes principales du portfolio NGOMA Global Tech."""
import os
from flask import Blueprint, Response, current_app, render_template
from data.projects import PROJECTS

main_bp = Blueprint("main", __name__)


def _prepared_projects():
    """Filtre proprement les captures existantes dans chaque galerie."""
    static_root = current_app.static_folder
    out = []
    for p in PROJECTS:
        item = dict(p)
        valid_gallery = []
        for g in p.get("gallery", []):
            rel = g["src"].replace("/static/", "").replace("/", os.sep)
            if os.path.exists(os.path.join(static_root, rel)):
                valid_gallery.append(g)
        if not valid_gallery:
            valid_gallery = [{"src": p["image"], "label": "Aperçu"}]
        item["gallery"] = valid_gallery
        out.append(item)
    return out


@main_bp.route("/")
def index():
    return render_template("index.html", projects=_prepared_projects())


@main_bp.route("/favicon.svg")
def favicon_svg():
    """Favicon officiel NG TECH — Version A (Orbite Chrome & Satellite Rubis)."""
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
  <rect width="160" height="160" rx="34" fill="#090B11"/>
  <g transform="translate(6, 22)">
    <defs>
      <linearGradient id="fm" x1="22" y1="22" x2="124" y2="94" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="50%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#64748B"/>
      </linearGradient>
      <linearGradient id="fo" x1="12" y1="88" x2="136" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#64748B"/>
        <stop offset="48%" stop-color="#FFFFFF"/>
        <stop offset="82%" stop-color="#F87171"/>
        <stop offset="100%" stop-color="#EF4444"/>
      </linearGradient>
      <mask id="fk">
        <rect width="148" height="116" fill="white"/>
        <path d="M10 83C19 101 58 103 97 86C128 73 142 54 134 38" stroke="black" stroke-width="12.5" stroke-linecap="round"/>
      </mask>
    </defs>
    <path d="M12 78C5 63 22 41 56 28C93 14 126 19 134 36" stroke="#94A3B8" stroke-opacity="0.34" stroke-width="3.6" stroke-linecap="round"/>
    <g mask="url(#fk)">
      <polygon points="24,89 24,27 36,27 61,67 61,27 72,27 72,89 60,89 35,49 35,89" fill="url(#fm)"/>
      <polygon points="118,39 118,27 91,27 80,38 80,78 91,89 118,89 118,53 98,53 98,63 107,63 107,77 95,77 91,73 91,42 95,38 118,38" fill="url(#fm)"/>
    </g>
    <path d="M12 80C21 98 59 101 97 85C127 72 141 54 134 38" stroke="url(#fo)" stroke-width="5.2" stroke-linecap="round"/>
    <circle cx="122" cy="24" r="5.5" fill="#EF4444"/>
  </g>
</svg>"""
    return Response(svg, mimetype="image/svg+xml")
