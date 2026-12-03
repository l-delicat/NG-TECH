# NG TECH — NGOMA Global Tech

Portfolio web modulaire de **Delicat Ngoma Lawrence** (*AI-Assisted Full Stack Developer*), propulsé par **Python (Flask)** en local/serveur et exporté en version statique prête pour **GitHub Pages** (`docs/`).

- **Site en ligne (Vercel — principal)** : `https://ng-tech.vercel.app`
- **Dépôt GitHub (`NG-TECH`)** : `https://github.com/l-delicat/NG-TECH`
- **Miroir GitHub Pages** : `https://l-delicat.github.io/NG-TECH/`

## Structure du projet

```text
NG-TECH/
├── app.py                  # Application Factory Flask
├── build_static.py         # Génération du site statique dans docs/ pour GitHub Pages
├── config.py               # Coordonnées (+221 77 464 40 88) et marque
├── database.py             # Stockage SQLite des prises de contact
├── data/projects.py        # Données des 5 réalisations web
├── docs/                   # Version statique déployable directement sur GitHub Pages
├── routes/
│   ├── main.py             # Page principale et favicon vectoriel
│   └── api.py              # API REST /api/leads
├── templates/
│   ├── base.html
│   ├── index.html
│   └── partials/           # navbar, hero, projects, about, expertise, estimator, contact, drawer, cmd_palette
├── static/
│   ├── css/                # tokens.css, layout.css, components.css, animations.css
│   ├── js/                 # starfield.js, projects.js, navigation.js, interactions.js
│   └── images/projects/    # Captures réelles optimisées en WebP
├── marketing/logo/         # Logos vectoriels SVG & PNG HD
└── tests/test_portfolio.py # Suite de tests automatisés
```

## Démarrage rapide (Flask)

```bash
python app.py
```

Ouvrir `http://127.0.0.1:5000/`.

## Mettre à jour la version GitHub Pages (`docs/`)

```bash
python build_static.py
```

## Tests

```bash
python -m unittest discover -s tests -v
```
