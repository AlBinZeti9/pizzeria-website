# ANIMA PIZZERIA - Site Web Officiel

Site web professionnel, moderne et performant pour ANIMA PIZZERIA PLAGE BCEAO YOFF, construit avec Next.js 14, Tailwind CSS et optimisé pour les performances mobiles.

## 🚀 Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 4
- **TypeScript**: Pour la sécurité des types
- **Image Optimization**: Next.js Image + Unsplash
- **Icons**: Lucide React
- **Hébergement**: Vercel (recommandé)

## 📋 Fonctionnalités

### Pages Implémentées

1. **Page d'Accueil** (`/`)
   - Hero section avec image haute qualité
   - Points forts du restaurant
   - Spécialités en vedette
   - Témoignages clients
   - Appels à l'action WhatsApp

2. **Menu** (`/menu`)
   - Filtrage par catégorie
   - Images optimisées pour chaque plat
   - Commande directe via WhatsApp
   - Design responsive

3. **À Propos** (`/about`)
   - Histoire du restaurant
   - Nos valeurs
   - Four à bois traditionnel
   - Ambiance et philosophie

4. **Services** (`/services`)
   - Repas sur place
   - Livraison
   - Drive
   - Service traiteur
   - Horaires d'ouverture

5. **Avis Clients** (`/testimonials`)
   - Affichage des témoignages
   - Note moyenne (4,9/5)
   - Liens vers réseaux sociaux

6. **Contact** (`/contact`)
   - Formulaire de contact (WhatsApp)
   - Informations de contact
   - Google Maps intégré
   - Horaires

### Intégrations

- **WhatsApp Business**: Liens directs pour commandes et réservations
- **Google Maps**: Localisation du restaurant
- **Réseaux Sociaux**: Instagram et Facebook

### SEO & Performance

- ✅ Meta tags optimisés
- ✅ Open Graph pour réseaux sociaux
- ✅ Structured Data (Schema.org)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Images optimisées (WebP, AVIF)
- ✅ Lazy loading
- ✅ Mobile-first design
- ✅ Core Web Vitals optimisés

## 🛠️ Installation et Développement

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-repo/pizzeria-website.git
cd pizzeria-website

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Build Production

```bash
# Créer le build de production
npm run build

# Démarrer le serveur de production
npm start
```

## 📁 Structure du Projet

```
pizzeria-website/
├── app/                      # Pages Next.js (App Router)
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Page d'accueil
│   ├── menu/                # Page menu
│   ├── about/               # Page à propos
│   ├── services/            # Page services
│   ├── testimonials/        # Page avis
│   ├── contact/             # Page contact
│   ├── sitemap.ts           # Sitemap dynamique
│   └── robots.ts            # Robots.txt dynamique
├── components/              # Composants React
│   ├── Navbar.tsx          # Navigation
│   ├── Footer.tsx          # Pied de page
│   ├── Hero.tsx            # Section hero
│   ├── MenuCard.tsx        # Carte menu
│   ├── TestimonialCard.tsx # Carte témoignage
│   └── StructuredData.tsx  # Schema.org JSON-LD
├── data/                    # Données du site
│   ├── menu.ts             # Données du menu
│   ├── testimonials.ts     # Témoignages
│   └── restaurant.ts       # Infos restaurant
├── lib/                     # Utilitaires
│   ├── whatsapp.ts         # Fonctions WhatsApp
│   └── metadata.ts         # Métadonnées SEO
├── public/                  # Fichiers statiques
│   └── images/             # Images locales
└── next.config.ts          # Configuration Next.js
```

## 🎨 Personnalisation

### Modifier les Informations du Restaurant

Éditez `/data/restaurant.ts` pour modifier:
- Nom et slogan
- Coordonnées (téléphone, email, adresse)
- Horaires
- Réseaux sociaux
- Services offerts

### Modifier le Menu

Éditez `/data/menu.ts` pour:
- Ajouter/modifier des plats
- Changer les catégories
- Mettre à jour les prix
- Remplacer les images

### Modifier les Témoignages

Éditez `/data/testimonials.ts` pour:
- Ajouter de nouveaux avis
- Mettre à jour la note moyenne

### Changer les Couleurs

Modifiez `/app/globals.css` et les classes Tailwind dans les composants.

Palette actuelle:
- Bleu primaire: `blue-600` (#1e40af)
- Orange accent: `orange-500` (#ea580c)
- Vert WhatsApp: `green-600`

## 🚀 Déploiement

### Déploiement sur Vercel (Recommandé)

1. Créer un compte sur [Vercel](https://vercel.com)
2. Connecter votre repository GitHub
3. Cliquer sur "Deploy"

Vercel détectera automatiquement Next.js et configurera tout.

### Variables d'Environnement

Aucune variable d'environnement n'est requise pour le moment.

### Domaine Personnalisé

1. Dans les paramètres Vercel, aller dans "Domains"
2. Ajouter votre domaine personnalisé
3. Suivre les instructions pour configurer le DNS

## 📱 Intégration WhatsApp

Le site utilise l'API WhatsApp Web pour:
- Commandes en ligne
- Réservations de table
- Demandes traiteur
- Contact général

Format du lien: `https://wa.me/221XXXXXXX?text=message`

Modifier le numéro dans `/data/restaurant.ts`:
```typescript
contact: {
  whatsapp: '221781735722', // Sans le +
}
```

## 🔗 Automations n8n (À Implémenter)

Pour ajouter des automations:

1. Créer un workflow n8n avec un webhook
2. Ajouter le webhook URL dans les formulaires
3. Configurer les notifications email
4. Paramétrer le suivi des leads

Exemple de workflow:
- Webhook reçoit les données du formulaire
- Envoi d'email à `animadelapizza@gmail.com`
- Sauvegarde dans une base de données (optionnel)
- Follow-up automatique après 24h

## 📊 Performance

Objectifs de performance:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **Mobile Score**: 90+
- **Desktop Score**: 95+

## 🧪 Tests

```bash
# Linter
npm run lint

# Build test
npm run build
```

## 📝 License

© 2024 ANIMA PIZZERIA. Tous droits réservés.

## 🤝 Support

Pour toute question ou assistance:
- Email: animadelapizza@gmail.com
- Téléphone: +221 78 173 57 22

## 🎯 Roadmap

- [ ] Système de commande en ligne intégré
- [ ] Espace client
- [ ] Programme de fidélité
- [ ] Blog avec recettes
- [ ] Galerie photos
- [ ] Mode sombre
- [ ] Multi-langues (Français, Anglais, Wolof)
