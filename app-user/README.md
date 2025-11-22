# Kiraa - Rental Marketplace (User App)

Une application web moderne et responsive pour une marketplace de location. Interface utilisateur complète avec animations fluides, design professionnel et expérience mobile-first.

## 🎨 Design & Style

- **Couleur primaire**: `#0369A1` (bleu professionnel)
- **Palette**: Tons dérivés du primaire (50-900)
- **Police**: Inter (Google Fonts)
- **Esthétique**: Corporatif, accueillant, lumineux, minimal et aéré
- **Animations**: Framer Motion pour des transitions fluides

## 🚀 Technologies

- **React 19** avec TypeScript
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS v4** - Styling avec custom theme
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide React** - Icônes modernes
- **React Leaflet** - Cartes interactives (OpenStreetMap)
- **React DatePicker** - Sélection de dates stylée

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build

# Preview du build
npm run preview
```

## 📱 Pages Implémentées

### 1. **Home (Accueil)**
- Hero section avec animation de texte rotatif
- Barre de recherche sophistiquée avec :
  - Recherche par mots-clés
  - Localisation
  - Sélection de dates
- Raccourcis catégories avec icônes
- Articles populaires en grille responsive

### 2. **Categories**
- Vue d'ensemble de toutes les catégories
- Filtrage par catégorie spécifique via URL (`/categories/:slug`)
- Filtres avancés :
  - Tri par prix (croissant/décroissant)
  - Filtrage par fourchette de prix
- Grille responsive (1-4 colonnes selon l'écran)

### 3. **ItemDetails**
- Affichage détaillé d'un article
- Galerie d'images
- Carte interactive avec localisation
- Informations :
  - Prix par jour
  - Description complète
  - Disponibilité
  - Profil du propriétaire
- Boutons d'action (contacter, voir profil)

### 4. **Profile**
- En-tête avec photo de profil et cover
- Informations utilisateur (email, téléphone, localisation)
- 3 onglets avec animations :
  - **Mes locations**: Liste des locations en cours
  - **Historique**: Historique des locations passées
  - **Paramètres**: Gestion des notifications, confidentialité, etc.

### 5. **Messages**
- Interface de chat complète
- Sidebar avec liste des conversations
- Recherche de conversations
- Zone de chat avec :
  - Historique des messages
  - Bulles de messages stylées
  - Input avec envoi par Enter
- Badge de messages non lus
- Responsive : sidebar mobile / split-view desktop

## 🎯 Fonctionnalités Responsives

### Desktop (lg+)
- Navbar fixée en haut avec liens horizontaux
- Layout multi-colonnes optimisé
- Hover effects et animations riches

### Mobile & Tablette
- Bottom navbar fixée avec 4 icônes principales
- Navigation type "mobile app"
- Layout adaptatif (1-2 colonnes)
- Touch-friendly interactions

## 🎨 Custom Clamp Utilities

Le projet utilise des classes CSS custom avec `clamp()` pour une responsivité fluide :

### Typographie
```css
.text-clamp-xs    /* clamp(0.75rem, 0.8vw, 0.875rem) */
.text-clamp-sm    /* clamp(0.875rem, 1vw, 1rem) */
.text-clamp-base  /* clamp(1rem, 1.2vw, 1.125rem) */
.text-clamp-lg    /* clamp(1.125rem, 1.5vw, 1.25rem) */
.text-clamp-xl    /* clamp(1.25rem, 1.8vw, 1.5rem) */
.text-clamp-2xl   /* jusqu'à 5xl... */
```

### Spacing
```css
.p-clamp-xs       /* padding responsive */
.px-clamp-lg      /* padding horizontal */
.py-clamp-2xl     /* padding vertical */
.gap-clamp-md     /* gap pour flexbox/grid */
.mt-clamp-xl      /* margin top */
/* etc... */
```

## 📂 Structure du Projet

```
app-user/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation (desktop + mobile)
│   │   ├── ItemCard.tsx         # Card d'article
│   │   ├── CategoryCard.tsx     # Card de catégorie
│   │   └── SearchBar.tsx        # Barre de recherche avancée
│   ├── pages/
│   │   ├── Home.tsx             # Page d'accueil
│   │   ├── Categories.tsx       # Liste/filtrage catégories
│   │   ├── ItemDetails.tsx      # Détails article + map
│   │   ├── Profile.tsx          # Profil utilisateur
│   │   └── Messages.tsx         # Interface de chat
│   ├── data/
│   │   └── mockData.ts          # Données de test
│   ├── App.tsx                  # Routing principal
│   ├── main.tsx                 # Point d'entrée
│   └── index.css                # Styles globaux + theme
├── package.json
└── README.md
```

## 🎭 Animations

Toutes les pages utilisent Framer Motion pour :
- Fade-in au chargement
- Transitions entre onglets/pages
- Hover effects sur les cards
- Scale animations sur les boutons
- Layout animations pour les tabs actifs

## 🗺️ Cartes (Leaflet)

Les cartes utilisent OpenStreetMap (gratuit) via React Leaflet :
- Affichage de la localisation des articles
- Markers cliquables
- Zoom/pan interactif
- Style cohérent avec le design

## 📊 Données Mock

Le fichier `src/data/mockData.ts` contient :
- 12 articles de démonstration (différentes catégories)
- 7 catégories avec icônes
- 4 conversations de chat
- 1 profil utilisateur

Toutes les images proviennent d'Unsplash et Pravatar (placeholders).

## 🎯 Points d'Amélioration Future

- [ ] Authentification (login/register)
- [ ] Flux propriétaire (ajout d'articles)
- [ ] Intégration API backend
- [ ] Système de paiement
- [ ] Système de notation/avis
- [ ] Upload d'images réelles
- [ ] Notifications en temps réel
- [ ] Géolocalisation réelle

## 🌐 URLs Disponibles

```
/                              → Home
/categories                    → Toutes les catégories
/categories/:categorySlug      → Catégorie spécifique
/items/:itemId                 → Détails d'un article
/profile                       → Profil utilisateur
/messages                      → Interface de chat
```

## 🎨 Palette de Couleurs

```css
Primary: #0369A1
├── 50:  #f0f9ff
├── 100: #e0f2fe
├── 200: #bae6fd
├── 300: #7dd3fc
├── 400: #38bdf8
├── 500: #0ea5e9
├── 600: #0369a1 ⭐ (Principal)
├── 700: #075985
├── 800: #0c4a6e
└── 900: #082f49

Text:
├── Primary:   #1f2937
├── Secondary: #6b7280
└── Light:     #9ca3af
```

## 📱 Breakpoints

```css
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablet */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large */
```

## ✨ Caractéristiques Notables

- **Zero default HTML styles** - Tout est stylé manuellement
- **Mobile-first approach** - Design pensé pour mobile d'abord
- **Fluid typography** - Tailles de texte adaptatives avec clamp()
- **Smooth animations** - 60fps avec Framer Motion
- **Professional spacing** - Système de spacing cohérent
- **Accessible** - Contraste et navigation au clavier
- **Performance optimisée** - Lazy loading, code splitting

## 📝 Notes

- Pas d'authentification implémentée (prévu pour v2)
- Pas de backend connecté (données mock uniquement)
- Cartes avec coordonnées factices (villes françaises)
- Images placeholder (Unsplash + Pravatar)

---

**Version**: 1.0.0
**Auteur**: Équipe Kiraa
**License**: Propriétaire
