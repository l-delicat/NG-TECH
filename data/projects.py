"""Catalogue des 7 projets réels opérationnels de Delicat Ngoma Lawrence (NGOMA Global Tech)."""

PROJECTS = [
    {
        "id": "restodirect",
        "number": "01",
        "featured": False,
        "name": "RestoDirect",
        "category": "plateformes",
        "category_label": "SaaS Multi-Tenant · Restauration",
        "year": "2026",
        "location": "Gabon & Sénégal",
        "live_url": "https://restodirect.online",
        "short_desc": "Plateforme SaaS multi-tenant (restodirect.online) permettant à tout restaurateur de lancer sa boutique de commande en ligne en 3 min avec 0 % de commission et suivi temps réel.",
        "image": "/static/images/projects/restodirect_home.webp",
        "gallery": [
            {"src": "/static/images/projects/restodirect_home.webp", "label": "Portail SaaS RestoDirect"},
            {"src": "/static/images/projects/restodirect_demo.webp", "label": "Vitrine Live · King Pizza Dakar"}
        ],
        "stack": ["Python · FastAPI", "React 19 · TypeScript", "Vite · Tailwind v4", "SSE Temps Réel", "Docker · PostgreSQL"],
        "context": "Plateforme SaaS white-label déployée en production sur restodirect.online permettant aux restaurants, pizzerias, burgers et grillades au Gabon et au Sénégal de recevoir leurs commandes en ligne sur leur propre sous-domaine avec 0 % de commission.",
        "highlights": [
            "Création autonome de boutique en 3 minutes avec sous-domaine dédié (*.restodirect.online), horaires live et QR Code HD imprimable.",
            "Vitrines clients rapides avec panier isolé par boutique, constructeur d'options universel et suivi de commande SSE sans compte.",
            "Espace gérant temps réel : alerte sonore, paiements Wave / Orange Money / Free Money / Espèces, ticket cuisine 80 mm et export CSV.",
            "Tour de contrôle Super-Admin (GMV FCFA, MRR estimé, gestion des abonnements en 1 clic et journal d'audit sécurité OWASP)."
        ],
        "architecture": [
            "Backend Python FastAPI asynchrone (SQLAlchemy async, JWT PyJWT, Bcrypt, jetons SHA-256 et flux Server-Sent Events).",
            "Frontend React 19 + TypeScript + Vite 6 / Tailwind CSS v4 déployé en container Docker multi-stage avec PostgreSQL 16."
        ]
    },
    {
        "id": "ng-shop",
        "number": "02",
        "featured": False,
        "name": "NG Shop",
        "category": "ecommerce",
        "category_label": "SaaS E-commerce & PWA Multi-Pays",
        "year": "2026",
        "location": "Gabon (XAF) & Sénégal (XOF)",
        "live_url": "https://ngshop.online",
        "short_desc": "Plateforme e-commerce & PWA commerçant (ngshop.online) pour le Gabon et le Sénégal : boutique créée en 2 min, paiements Mobile Money, suivi temps réel et tableaux de bord.",
        "image": "/static/images/projects/ngoma_shop_home.webp",
        "gallery": [
            {"src": "/static/images/projects/ngoma_shop_home.webp", "label": "Portail NG Shop"},
            {"src": "/static/images/projects/ngoma_shop_demo.webp", "label": "Parcours Client & Mobile Money"}
        ],
        "stack": ["Python · Flask 3", "SQLAlchemy 2 · PostgreSQL", "Tailwind v4 · Vite", "PWA & SSE · Web Push", "Docker · Nginx"],
        "context": "Refonte V2 Clean Architecture déployée en production sur ngshop.online : plateforme e-commerce multi-pays conçue pour le Gabon (XAF · Airtel Money, Moov Money) et le Sénégal (XOF · Wave, Orange Money, Mixx by Yas) avec PWA commerçant installable.",
        "highlights": [
            "Boutique en ligne prête en 2 minutes avec sous-domaine dédié (*.ngshop.online), variantes avec stock par taille/couleur et frais de livraison par quartier.",
            "Moteur de paiement multi-passerelles avec webhooks signés HMAC-SHA256, Mobile Money Gabon & Sénégal et paiement à la livraison.",
            "PWA Commerçant installable (/sw.js) avec notifications SSE temps réel, Web Push VAPID, centre support et factures PDF.",
            "Sécurité Zero-Trust : authentification Email OTP & 2FA, Argon2id, vérification KYC stricte et CSP stricte par nonce."
        ],
        "architecture": [
            "Clean Architecture Flask 3 + SQLAlchemy 2 + PostgreSQL 16 + Redis + assets frontend Tailwind CSS v4 / Vite hashés.",
            "Déploiement production Docker & Nginx sur ngshop.online (cache assets immutable 1 an et streaming SSE sans buffering)."
        ]
    },
    {
        "id": "delipay",
        "number": "03",
        "featured": False,
        "name": "DeliPay",
        "category": "fintech",
        "category_label": "Fintech · Plateforme Web & API",
        "year": "2026",
        "location": "Gabon · Afrique",
        "live_url": "https://delipay-ga.web.app",
        "short_desc": "Plateforme financière en FCFA : compte relié à Airtel Money & Moov Money, transferts @DeliTag à 0 FCFA et gestion de cartes virtuelles Visa & Mastercard.",
        "image": "/static/images/projects/delipay_home.webp",
        "gallery": [
            {"src": "/static/images/projects/delipay_home.webp", "label": "Interface Web & Cartes Visa"}
        ],
        "stack": ["Node.js / Fastify 5", "SQLite WAL", "Web App & API", "API SasPay v1", "Docker"],
        "context": "Plateforme financière web et backend API conçue pour simplifier les paiements numériques et les achats internationaux en FCFA : dépôts et retraits Mobile Money, envois instantanés entre utilisateurs @DeliTag et gestion de cartes virtuelles Visa/Mastercard.",
        "highlights": [
            "Compte numérique FCFA relié aux réseaux Airtel Money et Moov Money (dépôts et retraits automatisés).",
            "Envois instantanés à 0 FCFA entre @DeliTag avec validation sécurisée par code PIN.",
            "Cartes virtuelles Visa & Mastercard en FCFA (recharge, gel, plafonds et suivi d'opérations).",
            "Interface Web responsive et PWA connectée en temps réel à l'API financière."
        ],
        "architecture": [
            "Backend HTTP Fastify 5 avec rate-limiting, authentification Bearer/Cookies et webhooks HMAC-SHA256.",
            "Persistance SQLite ACID en mode WAL (comptes, sessions, bénéficiaires, transferts, cartes).",
            "Conteneurisation complète Docker & docker-compose prête pour serveur VPS."
        ]
    },
    {
        "id": "ng-stream",
        "number": "04",
        "featured": False,
        "name": "NG-Stream",
        "category": "streaming",
        "category_label": "Plateforme Streaming PWA",
        "year": "2026",
        "location": "Web App & PWA (ng-stream.online)",
        "live_url": "https://ng-stream.online",
        "short_desc": "Plateforme de streaming multi-catalogues (Films, Séries, Anime, Jeunesse) déployée sur ng-stream.online avec lecteur HD/4K, installation PWA, profils utilisateurs et import TMDB.",
        "image": "/static/images/projects/ng_stream_home.webp",
        "gallery": [
            {"src": "/static/images/projects/ng_stream_home.webp", "label": "Accueil & Catalogue 4K"}
        ],
        "stack": ["Python", "Flask", "MariaDB · Redis", "PWA", "API TMDB"],
        "context": "Plateforme de streaming web installable (PWA) déployée sur ng-stream.online, structurée par univers (Films, Séries, Anime, Jeunesse) avec reprise de lecture, Watch Party et gestion de catalogue automatisée.",
        "highlights": [
            "Navigation fluide par catégories (Films, Séries, Anime, Jeunesse), recherche et liste de favoris.",
            "Application Web Progressive (PWA) installable sur ordinateur et smartphone.",
            "Gestion multi-profils, suivi de progression et module Watch Party.",
            "Dashboard administrateur complet avec enrichissement automatique des fiches via l'API TMDB."
        ],
        "architecture": [
            "Backend Python Flask organisé en Blueprints spécialisés (movies, series, watch, profiles, party, admin).",
            "Base de données MariaDB + Redis avec reverse proxy Nginx et système de cache SWR pour accélérer le catalogue."
        ]
    },
    {
        "id": "ngoma-qr-order",
        "number": "05",
        "featured": False,
        "name": "NGOMA QR Order",
        "category": "plateformes",
        "category_label": "Application Métier & Restauration",
        "year": "2026",
        "location": "Restauration · Temps réel",
        "short_desc": "Système de commande par QR code en salle : menu mobile par table, panier temps réel, alertes de stock, facturation et génération automatique des QR codes.",
        "image": "/static/images/projects/ngoma_qr_menu.webp",
        "gallery": [
            {"src": "/static/images/projects/ngoma_qr_menu.webp", "label": "Menu QR Table Client"},
            {"src": "/static/images/projects/ngoma_qr_admin.webp", "label": "Dashboard & Commandes"},
            {"src": "/static/images/projects/ngoma_qr_tables.webp", "label": "Tables & QR Codes"}
        ],
        "stack": ["Python", "Flask", "MySQL", "QRCode PIL", "JavaScript"],
        "context": "Application web complète conçue pour bars, snacks et restaurants : chaque table dispose de son QR code dédié pour consulter la carte sur smartphone et commander sans attente, pendant que l'équipe gère commandes, stocks, facturation et rôles.",
        "highlights": [
            "Menu client par table accessible via scan QR avec panier interactif en FCFA et disponibilité stock en direct.",
            "Dashboard gestionnaire temps réel : chiffre d'affaires, statuts de commande (Nouvelle, Préparation, Prête, Servie) et alertes sonores.",
            "Gestion des boissons, plats, factures imprimables, mouvements d'inventaire avec seuils critiques et génération automatique de QR codes."
        ],
        "architecture": [
            "Backend Python Flask organisé en modules spécialisés (auth, menu, tables, plats, facturation) avec gestion des rôles et mots de passe hachés.",
            "Base de données MySQL relationnelle (commandes, détails, mouvements de stock, factures, tables, notifications) et génération QR haute correction."
        ]
    },
    {
        "id": "ng-jobs",
        "number": "06",
        "featured": False,
        "name": "NG-Jobs",
        "category": "plateformes",
        "category_label": "Emploi & Services",
        "year": "2025",
        "location": "9 Provinces du Gabon",
        "short_desc": "Portail d'offres d'emploi et d'annuaire de services couvrant les 9 provinces du Gabon avec mise en relation directe WhatsApp et téléphone.",
        "image": "/static/images/projects/ng_jobs_home.webp",
        "gallery": [
            {"src": "/static/images/projects/ng_jobs_home.webp", "label": "Accueil · 9 Provinces"},
            {"src": "/static/images/projects/ng_jobs_catalog.webp", "label": "Offres d'emploi"},
            {"src": "/static/images/projects/ng_jobs_services.webp", "label": "Annuaire Services"}
        ],
        "stack": ["Python", "Flask", "SQLAlchemy", "MySQL", "Tailwind CSS"],
        "context": "Plateforme conçue pour connecter directement recruteurs, particuliers, candidats et artisans qualifiés dans les 9 provinces du Gabon sans intermédiaire.",
        "highlights": [
            "Double annuaire : offres d'emploi (Entreprises & Particuliers) et services locaux par catégorie.",
            "Filtrage multicritères par métier, contrat (CDI, CDD, Stage), province et quartier.",
            "Contact direct en un clic via WhatsApp ou appel téléphonique + gestion des favoris.",
            "Espace membre complet et back-office d'administration pour la modération."
        ],
        "architecture": [
            "Backend Flask + SQLAlchemy + Flask-Login + protection CSRF Flask-WTF.",
            "Base relationnelle MySQL et interface responsive conçue avec Tailwind CSS."
        ]
    },
    {
        "id": "dakar-shop",
        "number": "07",
        "featured": False,
        "name": "Dakar Shop",
        "category": "ecommerce",
        "category_label": "Site E-commerce",
        "year": "2026",
        "location": "Dakar, Sénégal",
        "short_desc": "Boutique en ligne légère dédiée aux maillots de football à Dakar : recherche instantanée par club, fiches produits et commande rapide via WhatsApp.",
        "image": "/static/images/projects/dakar_shop_catalog.webp",
        "gallery": [
            {"src": "/static/images/projects/dakar_shop_catalog.webp", "label": "Catalogue Clubs"},
            {"src": "/static/images/projects/dakar_shop_home.webp", "label": "Page d'accueil"}
        ],
        "stack": ["HTML5", "CSS3", "JavaScript Vanilla", "WhatsApp Checkout"],
        "context": "Site e-commerce rapide et mobile-first permettant aux clients à Dakar de trouver leur maillot, choisir leur taille et valider la commande en quelques secondes sur WhatsApp.",
        "highlights": [
            "Filtrage en direct par club en JavaScript sans rechargement de page.",
            "Fiches produits détaillées avec sélection de taille et badges de stock.",
            "Génération automatique du message WhatsApp pré-rempli pour livraison locale."
        ],
        "architecture": [
            "Frontend statique ultra-rapide sans framework lourd, optimisé pour les connexions mobiles."
        ]
    }
]
