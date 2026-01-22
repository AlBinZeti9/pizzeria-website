# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2024-01-22

### Ajouté

#### Pages
- Page d'accueil avec hero section et présentation
- Page menu avec filtrage par catégorie
- Page à propos avec histoire du restaurant
- Page services détaillant tous les services offerts
- Page témoignages avec avis clients
- Page contact avec formulaire et carte Google Maps

#### Composants
- Navbar responsive avec menu mobile
- Footer complet avec informations de contact
- Carte de menu avec images optimisées
- Carte de témoignage avec notation par étoiles
- Hero banner avec appels à l'action
- Structured data pour le SEO

#### Fonctionnalités
- Intégration WhatsApp pour commandes et réservations
- Optimisation d'images avec Next.js Image
- Design responsive mobile-first
- Lazy loading des images
- Animations CSS smooth
- Support pour les images Unsplash

#### SEO
- Meta tags optimisés pour chaque page
- Open Graph pour réseaux sociaux
- Twitter Cards
- Sitemap.xml dynamique
- Robots.txt
- Schema.org structured data (Restaurant)
- Keywords optimisés pour Dakar

#### Données
- Menu complet avec 17+ plats
- 8 témoignages clients
- Informations restaurant complètes
- Services détaillés
- Highlights du restaurant

#### Configuration
- Next.js 14 avec App Router
- Tailwind CSS 4
- TypeScript strict mode
- ESLint configuration
- Vercel deployment ready
- remotePatterns pour images Unsplash

#### Documentation
- README.md complet
- DEPLOYMENT.md pour instructions de déploiement
- N8N_INTEGRATION.md pour les automations
- CONTRIBUTING.md pour les contributeurs
- CHANGELOG.md (ce fichier)
- .env.example pour les variables d'environnement

#### Assets
- Palette de couleurs méditerranéenne
- Icônes Lucide React
- Police Inter pour meilleure lisibilité

### Optimisations

#### Performance
- Pre-rendering statique de toutes les pages
- Images en WebP/AVIF
- Code splitting automatique
- Lazy loading des composants lourds
- Cache headers optimisés

#### Accessibilité
- Aria labels sur tous les éléments interactifs
- Alt text sur toutes les images
- Navigation au clavier
- Respect du prefers-reduced-motion
- Contraste de couleurs WCAG AA

#### SEO Local
- Mots-clés spécifiques à Dakar
- Coordonnées GPS
- Horaires d'ouverture
- Informations de contact complètes
- Liens vers réseaux sociaux

### Sécurité
- Headers de sécurité configurés
- Pas d'inline scripts
- Validation des formulaires
- Protection XSS
- CSP headers ready

## [Unreleased]

### À Venir
- Système de commande en ligne intégré
- Espace client avec historique
- Programme de fidélité
- Blog avec recettes italiennes
- Galerie photos du restaurant
- Mode sombre
- Multi-langues (Français, Anglais, Wolof)
- Intégration système de paiement
- Réservation en ligne avec calendrier
- Avis clients avec modération
- Newsletter
- Webhooks n8n actifs
- Analytics avancés
