export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

export interface Item {
  id: string;
  title: string;
  category: string;
  categoryName: string;
  description: string;
  pricePerDay: number;
  location: string;
  coordinates: [number, number];
  available: boolean;
  image: string;
  owner: {
    name: string;
    avatar: string;
  };
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
}

export interface Conversation {
  id: string;
  contactName: string;
  contactAvatar: string;
  lastMessage: string;
  timestamp: Date;
  unread: number;
  messages: Message[];
}

export const categories: Category[] = [
  { id: '1', name: 'Outils', icon: 'Wrench', slug: 'outils' },
  { id: '2', name: 'Événements', icon: 'Calendar', slug: 'evenements' },
  { id: '3', name: 'Électronique', icon: 'Laptop', slug: 'electronique' },
  { id: '4', name: 'Sports', icon: 'Dumbbell', slug: 'sports' },
  { id: '5', name: 'Photo', icon: 'Camera', slug: 'photo' },
  { id: '6', name: 'Musique', icon: 'Music', slug: 'musique' },
  { id: '7', name: 'Camping', icon: 'Tent', slug: 'camping' },
];

export const items: Item[] = [
  {
    id: '1',
    title: 'Perceuse sans fil professionnelle',
    category: 'outils',
    categoryName: 'Outils',
    description: 'Perceuse sans fil puissante, idéale pour tous vos travaux de bricolage. Batterie lithium-ion longue durée incluse.',
    pricePerDay: 15,
    location: 'Paris 15e',
    coordinates: [48.8426, 2.2869],
    available: true,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',
    owner: {
      name: 'Marc Dubois',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
  },
  {
    id: '2',
    title: 'Tente 4 places imperméable',
    category: 'camping',
    categoryName: 'Camping',
    description: 'Tente familiale spacieuse, montage rapide en 5 minutes. Parfaite pour vos week-ends en nature.',
    pricePerDay: 25,
    location: 'Lyon 3e',
    coordinates: [45.7595, 4.8548],
    available: true,
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800',
    owner: {
      name: 'Sophie Martin',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
  },
  {
    id: '3',
    title: 'Appareil photo reflex Canon EOS',
    category: 'photo',
    categoryName: 'Photo',
    description: 'Reflex professionnel 24MP avec objectif 18-55mm. Parfait pour la photographie d\'événements et portraits.',
    pricePerDay: 40,
    location: 'Marseille 6e',
    coordinates: [43.2878, 5.3745],
    available: true,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    owner: {
      name: 'Pierre Lefebvre',
      avatar: 'https://i.pravatar.cc/150?img=33',
    },
  },
  {
    id: '4',
    title: 'Vélo électrique urbain',
    category: 'sports',
    categoryName: 'Sports',
    description: 'Vélo électrique confortable avec assistance jusqu\'à 25 km/h. Autonomie de 60 km, parfait pour la ville.',
    pricePerDay: 30,
    location: 'Bordeaux Centre',
    coordinates: [44.8378, -0.5792],
    available: true,
    image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=800',
    owner: {
      name: 'Julie Bernard',
      avatar: 'https://i.pravatar.cc/150?img=9',
    },
  },
  {
    id: '5',
    title: 'Enceinte Bluetooth portable JBL',
    category: 'musique',
    categoryName: 'Musique',
    description: 'Son puissant et clair, étanche, jusqu\'à 20h d\'autonomie. Idéale pour vos soirées et événements.',
    pricePerDay: 10,
    location: 'Toulouse Capitole',
    coordinates: [43.6047, 1.4442],
    available: true,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
    owner: {
      name: 'Thomas Petit',
      avatar: 'https://i.pravatar.cc/150?img=15',
    },
  },
  {
    id: '6',
    title: 'Ordinateur portable gaming',
    category: 'electronique',
    categoryName: 'Électronique',
    description: 'PC portable haute performance avec RTX 3060, 16GB RAM. Parfait pour le gaming et le montage vidéo.',
    pricePerDay: 35,
    location: 'Lille Centre',
    coordinates: [50.6292, 3.0573],
    available: false,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    owner: {
      name: 'Alexandre Roux',
      avatar: 'https://i.pravatar.cc/150?img=52',
    },
  },
  {
    id: '7',
    title: 'Projecteur vidéo HD',
    category: 'evenements',
    categoryName: 'Événements',
    description: 'Projecteur Full HD 1080p, luminosité 3000 lumens. Idéal pour présentations et soirées cinéma.',
    pricePerDay: 45,
    location: 'Nantes Graslin',
    coordinates: [47.2184, -1.5536],
    available: true,
    image: 'https://images.unsplash.com/photo-1560699696-f8f9e7c8c3d2?w=800',
    owner: {
      name: 'Émilie Girard',
      avatar: 'https://i.pravatar.cc/150?img=16',
    },
  },
  {
    id: '8',
    title: 'Scie circulaire électrique',
    category: 'outils',
    categoryName: 'Outils',
    description: 'Scie circulaire professionnelle 1800W avec guide de coupe. Pour découpes précises du bois.',
    pricePerDay: 18,
    location: 'Strasbourg Centre',
    coordinates: [48.5734, 7.7521],
    available: true,
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800',
    owner: {
      name: 'François Morel',
      avatar: 'https://i.pravatar.cc/150?img=56',
    },
  },
  {
    id: '9',
    title: 'Kayak gonflable 2 places',
    category: 'sports',
    categoryName: 'Sports',
    description: 'Kayak robuste et stable, facile à transporter. Pagaies et pompe incluses.',
    pricePerDay: 28,
    location: 'Montpellier Antigone',
    coordinates: [43.6108, 3.8767],
    available: true,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    owner: {
      name: 'Camille Durand',
      avatar: 'https://i.pravatar.cc/150?img=10',
    },
  },
  {
    id: '10',
    title: 'Drone avec caméra 4K',
    category: 'photo',
    categoryName: 'Photo',
    description: 'Drone DJI avec stabilisation 3 axes et caméra 4K. Autonomie 30 minutes, portée 2km.',
    pricePerDay: 50,
    location: 'Nice Promenade',
    coordinates: [43.6961, 7.2661],
    available: true,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
    owner: {
      name: 'Laurent Blanc',
      avatar: 'https://i.pravatar.cc/150?img=68',
    },
  },
  {
    id: '11',
    title: 'Machine à café professionnelle',
    category: 'evenements',
    categoryName: 'Événements',
    description: 'Machine expresso semi-automatique pour événements. Capacité 50 tasses/heure.',
    pricePerDay: 35,
    location: 'Rennes Centre',
    coordinates: [48.1173, -1.6778],
    available: true,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    owner: {
      name: 'Isabelle Moreau',
      avatar: 'https://i.pravatar.cc/150?img=23',
    },
  },
  {
    id: '12',
    title: 'Guitare électrique Fender',
    category: 'musique',
    categoryName: 'Musique',
    description: 'Stratocaster classique avec ampli 20W inclus. Son vintage et polyvalent.',
    pricePerDay: 22,
    location: 'Grenoble Hyper-Centre',
    coordinates: [45.1885, 5.7245],
    available: true,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
    owner: {
      name: 'Nicolas Simon',
      avatar: 'https://i.pravatar.cc/150?img=61',
    },
  },
];

export const conversations: Conversation[] = [
  {
    id: '1',
    contactName: 'Marc Dubois',
    contactAvatar: 'https://i.pravatar.cc/150?img=12',
    lastMessage: 'La perceuse est disponible ce week-end !',
    timestamp: new Date('2025-10-24T10:30:00'),
    unread: 2,
    messages: [
      {
        id: '1',
        senderId: 'other',
        content: 'Bonjour, je suis intéressé par votre perceuse.',
        timestamp: new Date('2025-10-24T09:15:00'),
        isOwn: false,
      },
      {
        id: '2',
        senderId: 'me',
        content: 'Bonjour ! Elle est disponible quand souhaitez-vous ?',
        timestamp: new Date('2025-10-24T09:20:00'),
        isOwn: true,
      },
      {
        id: '3',
        senderId: 'other',
        content: 'Ce week-end serait parfait.',
        timestamp: new Date('2025-10-24T09:25:00'),
        isOwn: false,
      },
      {
        id: '4',
        senderId: 'other',
        content: 'La perceuse est disponible ce week-end !',
        timestamp: new Date('2025-10-24T10:30:00'),
        isOwn: false,
      },
    ],
  },
  {
    id: '2',
    contactName: 'Sophie Martin',
    contactAvatar: 'https://i.pravatar.cc/150?img=5',
    lastMessage: 'Merci beaucoup pour la location !',
    timestamp: new Date('2025-10-23T16:45:00'),
    unread: 0,
    messages: [
      {
        id: '1',
        senderId: 'other',
        content: 'Bonjour, la tente est-elle toujours disponible ?',
        timestamp: new Date('2025-10-23T14:00:00'),
        isOwn: false,
      },
      {
        id: '2',
        senderId: 'me',
        content: 'Oui tout à fait ! Pour combien de jours ?',
        timestamp: new Date('2025-10-23T14:30:00'),
        isOwn: true,
      },
      {
        id: '3',
        senderId: 'other',
        content: 'Merci beaucoup pour la location !',
        timestamp: new Date('2025-10-23T16:45:00'),
        isOwn: false,
      },
    ],
  },
  {
    id: '3',
    contactName: 'Pierre Lefebvre',
    contactAvatar: 'https://i.pravatar.cc/150?img=33',
    lastMessage: 'À bientôt !',
    timestamp: new Date('2025-10-22T11:20:00'),
    unread: 0,
    messages: [
      {
        id: '1',
        senderId: 'me',
        content: 'Bonjour, je cherche un appareil photo pour un mariage.',
        timestamp: new Date('2025-10-22T10:00:00'),
        isOwn: true,
      },
      {
        id: '2',
        senderId: 'other',
        content: 'Mon Canon EOS est parfait pour ça ! Quand en avez-vous besoin ?',
        timestamp: new Date('2025-10-22T10:15:00'),
        isOwn: false,
      },
      {
        id: '3',
        senderId: 'other',
        content: 'À bientôt !',
        timestamp: new Date('2025-10-22T11:20:00'),
        isOwn: false,
      },
    ],
  },
  {
    id: '4',
    contactName: 'Julie Bernard',
    contactAvatar: 'https://i.pravatar.cc/150?img=9',
    lastMessage: 'D\'accord, merci pour l\'info.',
    timestamp: new Date('2025-10-21T15:30:00'),
    unread: 0,
    messages: [
      {
        id: '1',
        senderId: 'other',
        content: 'Bonjour, le vélo électrique est-il en bon état ?',
        timestamp: new Date('2025-10-21T15:00:00'),
        isOwn: false,
      },
      {
        id: '2',
        senderId: 'me',
        content: 'Oui, il a été révisé le mois dernier !',
        timestamp: new Date('2025-10-21T15:10:00'),
        isOwn: true,
      },
      {
        id: '3',
        senderId: 'other',
        content: 'D\'accord, merci pour l\'info.',
        timestamp: new Date('2025-10-21T15:30:00'),
        isOwn: false,
      },
    ],
  },
];

export interface RenterProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
  memberSince: string;
  bio: string;
  rating: number;
  totalReviews: number;
  responseTime: string;
  verified: boolean;
  itemsListed: number;
  completedRentals: number;
}

export const currentUser = {
  name: 'Utilisateur Demo',
  email: 'demo@kiraa.fr',
  phone: '+33 6 12 34 56 78',
  avatar: 'https://i.pravatar.cc/150?img=1',
  location: 'Paris, France',
  memberSince: 'Janvier 2024',
};

export const renterProfiles: RenterProfile[] = [
  {
    id: 'r1',
    name: 'Marc Dubois',
    email: 'marc.dubois@email.fr',
    phone: '+33 6 23 45 67 89',
    avatar: 'https://i.pravatar.cc/150?img=12',
    location: 'Paris 15e',
    memberSince: 'Mars 2023',
    bio: 'Passionné de bricolage et de partage. Je propose mes outils professionnels en location pour aider la communauté à réaliser leurs projets. Disponible pour conseils techniques.',
    rating: 4.8,
    totalReviews: 47,
    responseTime: 'Moins d\'une heure',
    verified: true,
    itemsListed: 12,
    completedRentals: 89,
  },
  {
    id: 'r2',
    name: 'Sophie Martin',
    email: 'sophie.martin@email.fr',
    phone: '+33 6 34 56 78 90',
    avatar: 'https://i.pravatar.cc/150?img=5',
    location: 'Lyon 3e',
    memberSince: 'Juin 2023',
    bio: 'Amoureuse de la nature et du camping. Je loue mon matériel de camping de qualité pour permettre à tous de profiter du grand air sans se ruiner.',
    rating: 5.0,
    totalReviews: 32,
    responseTime: 'Quelques heures',
    verified: true,
    itemsListed: 8,
    completedRentals: 65,
  },
  {
    id: 'r3',
    name: 'Pierre Lefebvre',
    email: 'pierre.lefebvre@email.fr',
    phone: '+33 6 45 67 89 01',
    avatar: 'https://i.pravatar.cc/150?img=33',
    location: 'Marseille 6e',
    memberSince: 'Janvier 2023',
    bio: 'Photographe professionnel depuis 10 ans. Je propose mon équipement photo haut de gamme en location avec possibilité de formation rapide pour bien l\'utiliser.',
    rating: 4.9,
    totalReviews: 56,
    responseTime: 'Moins d\'une heure',
    verified: true,
    itemsListed: 15,
    completedRentals: 124,
  },
  {
    id: 'r4',
    name: 'Julie Bernard',
    email: 'julie.bernard@email.fr',
    phone: '+33 6 56 78 90 12',
    avatar: 'https://i.pravatar.cc/150?img=9',
    location: 'Bordeaux Centre',
    memberSince: 'Février 2024',
    bio: 'Cycliste urbaine convaincue ! Je propose mes vélos électriques pour découvrir Bordeaux autrement. Livraison possible dans certains quartiers.',
    rating: 4.7,
    totalReviews: 28,
    responseTime: 'Quelques heures',
    verified: true,
    itemsListed: 5,
    completedRentals: 42,
  },
  {
    id: 'r5',
    name: 'Thomas Petit',
    email: 'thomas.petit@email.fr',
    phone: '+33 6 67 89 01 23',
    avatar: 'https://i.pravatar.cc/150?img=15',
    location: 'Toulouse Capitole',
    memberSince: 'Septembre 2023',
    bio: 'DJ amateur et mélomane. Mon matériel audio pro est disponible pour vos événements. Toujours prêt à donner des conseils pour une soirée réussie.',
    rating: 4.6,
    totalReviews: 35,
    responseTime: 'Un jour',
    verified: false,
    itemsListed: 9,
    completedRentals: 53,
  },
  {
    id: 'r6',
    name: 'Alexandre Roux',
    email: 'alexandre.roux@email.fr',
    phone: '+33 6 78 90 12 34',
    avatar: 'https://i.pravatar.cc/150?img=52',
    location: 'Lille Centre',
    memberSince: 'Octobre 2022',
    bio: 'Gamer et créateur de contenu. Je loue mon setup gaming haute performance pour streamers et gamers occasionnels. Matériel très bien entretenu.',
    rating: 4.5,
    totalReviews: 41,
    responseTime: 'Quelques heures',
    verified: true,
    itemsListed: 7,
    completedRentals: 78,
  },
  {
    id: 'r7',
    name: 'Émilie Girard',
    email: 'emilie.girard@email.fr',
    phone: '+33 6 89 01 23 45',
    avatar: 'https://i.pravatar.cc/150?img=16',
    location: 'Nantes Graslin',
    memberSince: 'Avril 2023',
    bio: 'Organisatrice d\'événements professionnelle. Je propose mon matériel événementiel pour vos fêtes, mariages et réunions. Service impeccable garanti.',
    rating: 5.0,
    totalReviews: 63,
    responseTime: 'Moins d\'une heure',
    verified: true,
    itemsListed: 18,
    completedRentals: 156,
  },
  {
    id: 'r8',
    name: 'François Morel',
    email: 'francois.morel@email.fr',
    phone: '+33 6 90 12 34 56',
    avatar: 'https://i.pravatar.cc/150?img=56',
    location: 'Strasbourg Centre',
    memberSince: 'Juillet 2023',
    bio: 'Menuisier de métier. Mes outils professionnels sont à votre disposition. Je peux également vous donner des conseils pour vos projets de menuiserie.',
    rating: 4.9,
    totalReviews: 51,
    responseTime: 'Quelques heures',
    verified: true,
    itemsListed: 14,
    completedRentals: 97,
  },
  {
    id: 'r9',
    name: 'Camille Durand',
    email: 'camille.durand@email.fr',
    phone: '+33 6 01 23 45 67',
    avatar: 'https://i.pravatar.cc/150?img=10',
    location: 'Montpellier Antigone',
    memberSince: 'Mai 2024',
    bio: 'Sportive et aventurière ! Je loue mon équipement de sports nautiques. Parfait pour découvrir les joies du kayak sans investir dans du matériel.',
    rating: 4.8,
    totalReviews: 19,
    responseTime: 'Un jour',
    verified: true,
    itemsListed: 6,
    completedRentals: 31,
  },
  {
    id: 'r10',
    name: 'Laurent Blanc',
    email: 'laurent.blanc@email.fr',
    phone: '+33 6 12 34 56 78',
    avatar: 'https://i.pravatar.cc/150?img=68',
    location: 'Nice Promenade',
    memberSince: 'Août 2023',
    bio: 'Pilote de drone certifié. Je loue mes drones professionnels avec formation incluse si nécessaire. Assurance RC pro fournie.',
    rating: 5.0,
    totalReviews: 44,
    responseTime: 'Moins d\'une heure',
    verified: true,
    itemsListed: 11,
    completedRentals: 87,
  },
  {
    id: 'r11',
    name: 'Isabelle Moreau',
    email: 'isabelle.moreau@email.fr',
    phone: '+33 6 23 45 67 89',
    avatar: 'https://i.pravatar.cc/150?img=23',
    location: 'Rennes Centre',
    memberSince: 'Novembre 2023',
    bio: 'Barista professionnelle. Ma machine à café pro est parfaite pour vos événements. Je peux aussi venir faire une démo si besoin.',
    rating: 4.7,
    totalReviews: 26,
    responseTime: 'Quelques heures',
    verified: true,
    itemsListed: 4,
    completedRentals: 38,
  },
  {
    id: 'r12',
    name: 'Nicolas Simon',
    email: 'nicolas.simon@email.fr',
    phone: '+33 6 34 56 78 90',
    avatar: 'https://i.pravatar.cc/150?img=61',
    location: 'Grenoble Hyper-Centre',
    memberSince: 'Décembre 2023',
    bio: 'Musicien passionné. Je loue mes instruments et amplis pour vos répétitions ou concerts. Matériel haut de gamme régulièrement entretenu.',
    rating: 4.8,
    totalReviews: 33,
    responseTime: 'Quelques heures',
    verified: false,
    itemsListed: 10,
    completedRentals: 59,
  },
];
