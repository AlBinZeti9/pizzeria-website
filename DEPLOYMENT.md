# Guide de Déploiement - ANIMA PIZZERIA

Ce document explique comment déployer le site web ANIMA PIZZERIA sur Vercel.

## 🚀 Déploiement sur Vercel (Recommandé)

### Prérequis
- Un compte GitHub
- Un compte Vercel (gratuit)
- Le code source poussé sur GitHub

### Étapes de Déploiement

#### 1. Préparer le Repository GitHub

```bash
# Initialiser git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit: ANIMA PIZZERIA website"

# Ajouter le repository distant
git remote add origin https://github.com/votre-username/pizzeria-website.git

# Pousser le code
git push -u origin main
```

#### 2. Connecter Vercel

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer sur "Sign Up" ou "Log In"
3. Choisir "Continue with GitHub"
4. Autoriser Vercel à accéder à vos repositories

#### 3. Importer le Projet

1. Sur le dashboard Vercel, cliquer sur "Add New Project"
2. Sélectionner le repository `pizzeria-website`
3. Vercel détectera automatiquement Next.js
4. Garder les paramètres par défaut:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

#### 4. Configurer les Variables d'Environnement (Optionnel)

Si vous utilisez des variables d'environnement:

1. Dans les paramètres du projet, aller dans "Environment Variables"
2. Ajouter vos variables (voir `.env.example`)
3. Cliquer sur "Add"

#### 5. Déployer

1. Cliquer sur "Deploy"
2. Attendre 2-3 minutes pendant la construction
3. Votre site sera disponible sur `https://votre-projet.vercel.app`

### Configuration du Domaine Personnalisé

#### Ajouter un Domaine

1. Dans les paramètres du projet sur Vercel
2. Aller dans "Domains"
3. Cliquer sur "Add Domain"
4. Entrer votre domaine (ex: `animapizzeria.com`)

#### Configurer le DNS

##### Option A: Utiliser les nameservers Vercel (Recommandé)

1. Vercel vous donnera des nameservers (ex: `ns1.vercel-dns.com`)
2. Aller chez votre registrar de domaine
3. Remplacer les nameservers par ceux de Vercel
4. Attendre 24-48h pour la propagation DNS

##### Option B: Configurer manuellement

Ajouter ces enregistrements DNS chez votre registrar:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### Activer HTTPS

1. Vercel active automatiquement HTTPS
2. Le certificat SSL est généré gratuitement
3. Redirection HTTP → HTTPS automatique

### Déploiements Automatiques

Chaque fois que vous poussez du code sur GitHub:

```bash
git add .
git commit -m "Update: description du changement"
git push
```

Vercel déploiera automatiquement la nouvelle version.

### Branches et Environnements

- **Production**: Branch `main` → `animapizzeria.com`
- **Preview**: Autres branches → URLs de preview automatiques
- **Development**: Local → `localhost:3000`

## 🔧 Configuration Avancée

### Optimisation des Images

Les images Unsplash sont automatiquement optimisées par Next.js:
- Format WebP/AVIF
- Lazy loading
- Responsive sizing

### Cache et Performance

Vercel configure automatiquement:
- Edge Network CDN global
- Cache statique pour les assets
- ISR (Incremental Static Regeneration) si nécessaire

### Monitoring

1. Aller dans "Analytics" sur Vercel
2. Activer Web Analytics (gratuit)
3. Voir les Core Web Vitals
4. Monitorer les erreurs

## 🐛 Dépannage

### Le Build Échoue

```bash
# Tester le build localement
npm run build

# Vérifier les erreurs TypeScript
npm run lint
```

### Images ne s'Affichent Pas

Vérifier que `images.unsplash.com` est dans `remotePatterns` de `next.config.ts`.

### Erreur 404 sur les Pages

Vérifier que toutes les pages ont un `page.tsx` dans leur dossier respectif.

### WhatsApp ne Fonctionne Pas

Vérifier le numéro dans `/data/restaurant.ts`:
```typescript
whatsapp: '221781735722' // Format: code pays + numéro sans + ni espaces
```

## 📊 Après le Déploiement

### SEO

1. Soumettre le sitemap à Google:
   - Aller sur [Google Search Console](https://search.google.com/search-console)
   - Ajouter votre domaine
   - Soumettre `https://animapizzeria.com/sitemap.xml`

2. Vérifier les données structurées:
   - Tester avec [Rich Results Test](https://search.google.com/test/rich-results)

### Analytics (Optionnel)

1. Créer un compte Google Analytics
2. Obtenir l'ID de tracking (G-XXXXXXXXX)
3. Ajouter à `.env.production`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXX
   ```

### Intégration n8n

1. Créer un workflow n8n
2. Ajouter un webhook node
3. Configurer les notifications email
4. Mettre à jour les URLs de webhook dans le code

## 🔄 Maintenance

### Mettre à Jour le Menu

1. Éditer `/data/menu.ts`
2. Commit et push
3. Déploiement automatique

### Ajouter des Témoignages

1. Éditer `/data/testimonials.ts`
2. Commit et push
3. Déploiement automatique

### Changer les Informations de Contact

1. Éditer `/data/restaurant.ts`
2. Commit et push
3. Déploiement automatique

## 📞 Support

Pour toute question sur le déploiement:
- Documentation Vercel: https://vercel.com/docs
- Documentation Next.js: https://nextjs.org/docs
- Support Vercel: support@vercel.com

## ✅ Checklist Post-Déploiement

- [ ] Site accessible sur le domaine personnalisé
- [ ] HTTPS activé et fonctionne
- [ ] Toutes les pages se chargent correctement
- [ ] Images s'affichent correctement
- [ ] Liens WhatsApp fonctionnent
- [ ] Formulaire de contact fonctionne
- [ ] Google Maps s'affiche
- [ ] Responsive sur mobile testé
- [ ] Sitemap soumis à Google
- [ ] Analytics configuré (optionnel)
- [ ] Performance testée (Lighthouse)
