# Guide de Contribution - ANIMA PIZZERIA

Merci de votre intérêt pour contribuer au site web ANIMA PIZZERIA !

## 🚀 Commencer

### Prérequis

- Node.js 18 ou supérieur
- npm ou yarn
- Git
- Un éditeur de code (VS Code recommandé)

### Installation Locale

```bash
# Cloner le repository
git clone https://github.com/votre-repo/pizzeria-website.git
cd pizzeria-website

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## 📝 Convention de Code

### TypeScript

- Utiliser TypeScript pour tous les nouveaux fichiers
- Typer explicitement les props des composants
- Éviter `any`, utiliser des types spécifiques

```typescript
// ✅ Bon
interface MenuCardProps {
  item: MenuItem;
}

// ❌ Mauvais
interface MenuCardProps {
  item: any;
}
```

### React / Next.js

- Utiliser des composants fonctionnels avec hooks
- Privilégier les Server Components sauf si nécessaire
- Marquer avec `'use client'` uniquement si état/événements nécessaires

```typescript
// Server Component (par défaut)
export default function About() {
  return <div>...</div>;
}

// Client Component (si nécessaire)
'use client';
export default function ContactForm() {
  const [state, setState] = useState();
  return <form>...</form>;
}
```

### Styling avec Tailwind

- Utiliser les classes utilitaires Tailwind
- Mobile-first responsive design
- Pas de CSS inline sauf exception

```tsx
// ✅ Bon
<div className="flex flex-col md:flex-row gap-4">

// ❌ Mauvais
<div style={{ display: 'flex', flexDirection: 'column' }}>
```

### Nommage

- **Fichiers**: PascalCase pour composants (`MenuCard.tsx`)
- **Fonctions**: camelCase (`createWhatsAppLink`)
- **Constantes**: UPPER_SNAKE_CASE (`WHATSAPP_NUMBER`)
- **Composants**: PascalCase (`MenuCard`)

## 🌳 Structure des Branches

- `main` - Production, toujours stable
- `develop` - Développement actif
- `feature/*` - Nouvelles fonctionnalités
- `fix/*` - Corrections de bugs

### Créer une Branche

```bash
# Feature
git checkout -b feature/add-online-payment

# Fix
git checkout -b fix/menu-filter-bug
```

## ✨ Processus de Contribution

### 1. Fork et Clone

```bash
# Fork via GitHub UI
# Puis cloner votre fork
git clone https://github.com/votre-username/pizzeria-website.git
```

### 2. Créer une Branche

```bash
git checkout -b feature/votre-fonctionnalite
```

### 3. Faire vos Changements

- Écrire du code propre et lisible
- Suivre les conventions de style
- Commenter si nécessaire (pas trop)
- Tester localement

### 4. Tester

```bash
# Build
npm run build

# Lint
npm run lint

# Tester manuellement toutes les pages
```

### 5. Commit

Utiliser des messages de commit clairs:

```bash
# Format: type(scope): description

git commit -m "feat(menu): add vegetarian filter"
git commit -m "fix(contact): correct phone number format"
git commit -m "docs(readme): update deployment instructions"
```

Types de commit:
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage, pas de changement de code
- `refactor`: Refactoring
- `test`: Ajout de tests
- `chore`: Maintenance

### 6. Push

```bash
git push origin feature/votre-fonctionnalite
```

### 7. Pull Request

1. Aller sur GitHub
2. Créer une Pull Request
3. Décrire vos changements
4. Lier les issues concernées
5. Attendre la review

## 📋 Checklist PR

Avant de soumettre votre PR, vérifier:

- [ ] Le code compile sans erreurs (`npm run build`)
- [ ] Pas d'erreurs de linting (`npm run lint`)
- [ ] Testé sur desktop et mobile
- [ ] Images optimisées
- [ ] Pas de console.log oubliés
- [ ] README mis à jour si nécessaire
- [ ] Commit messages clairs

## 🎨 Design Guidelines

### Couleurs

Respecter la palette existante:

```css
Primary Blue: #1e40af (blue-700)
Orange Accent: #ea580c (orange-600)
WhatsApp Green: #16a34a (green-600)
Gray Text: #64748b (slate-500)
```

### Responsive Breakpoints

```
sm: 640px   // Mobile large
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

### Spacing

Utiliser les classes Tailwind standard:
- Padding/Margin: p-4, m-4 (16px)
- Gap: gap-4, gap-8
- Sections: py-16 md:py-24

## 📱 WhatsApp Integration

Pour ajouter un nouveau lien WhatsApp:

```typescript
import { createWhatsAppLink } from '@/lib/whatsapp';

// Utiliser
<a href={createWhatsAppLink('Votre message')}>
  Contact WhatsApp
</a>
```

## 📊 Données

### Ajouter un Plat au Menu

Éditer `/data/menu.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Nom du Plat',
  description: 'Description',
  price: '8.000 FCFA',
  image: 'https://images.unsplash.com/photo-...',
  category: 'pizzas', // ou autre catégorie
  halal: true, // optionnel
  highlight: true, // optionnel - featured item
}
```

### Ajouter un Témoignage

Éditer `/data/testimonials.ts`:

```typescript
{
  id: '9',
  name: 'Nom Client',
  rating: 5,
  comment: 'Commentaire...',
  date: '2024-01-20',
  platform: 'Google', // 'Google' | 'Instagram' | 'Facebook'
}
```

## 🐛 Signaler un Bug

1. Vérifier que le bug n'est pas déjà signalé
2. Créer une issue sur GitHub
3. Fournir:
   - Description claire du bug
   - Étapes pour reproduire
   - Comportement attendu vs actuel
   - Screenshots si pertinent
   - Navigateur/device

## 💡 Proposer une Fonctionnalité

1. Créer une issue "Feature Request"
2. Décrire la fonctionnalité
3. Expliquer le cas d'usage
4. Proposer une implémentation (optionnel)

## 🔒 Sécurité

Si vous découvrez une vulnérabilité de sécurité:

1. **NE PAS** créer d'issue publique
2. Envoyer un email à: animadelapizza@gmail.com
3. Inclure les détails de la vulnérabilité

## 📚 Ressources Utiles

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)

## ❓ Questions

Pour toute question:
- Ouvrir une issue sur GitHub
- Contacter l'équipe: animadelapizza@gmail.com

## 📜 License

En contribuant, vous acceptez que vos contributions soient sous la même licence que le projet.

---

Merci de contribuer à ANIMA PIZZERIA ! 🍕
