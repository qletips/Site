import type {
  DietaryTag,
  MenuCategory,
  Producer,
  SignatureDish,
  TimelineMilestone,
} from '../types';

export const IMAGES = {
  heroWoodfiredTable: '/src/assets/images/hero_woodfired_table_1798572741366.jpg',
  chefHearthSourcing: '/src/assets/images/chef_hearth_sourcing_1798572742121.jpg',
  dishCoteBoeuf: '/src/assets/images/dish_cote_boeuf_1798572742766.jpg',
  dishTurbotBraise: '/src/assets/images/dish_turbot_braise_1798572742294.jpg',
  dishPoireFumee: '/src/assets/images/dish_poire_fumee_1798572743053.jpg',
  chefOpenFlamesHero: '/src/assets/images/chef_hearth_sourcing_1798572742121.jpg',
  diningRoomCandlelight: '/src/assets/images/dining_room_candlelight_1798572743714.jpg',
} as const;

export const DIETARY_FILTERS: DietaryTag[] = ['Végétarien', 'Sans gluten'];

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'cote-de-boeuf',
    title: 'Côte de bœuf maturée',
    price: '42 €',
    description:
      'Bœuf charolais affiné 45 jours, saisi sur braise de chêne, carottes fanes rôties et beurre fumé.',
    image: IMAGES.dishCoteBoeuf,
    alt: 'Côte de bœuf maturée saisie sur braise de chêne avec carottes fanes',
    targetCategory: 'plats',
  },
  {
    id: 'turbot-sauvage',
    title: 'Turbot sauvage à la flamme',
    price: '38 €',
    description:
      "Pavé rôti sur l'arête, poireaux crayons brûlés, beurre blanc au citron confit et criste marine.",
    image: IMAGES.dishTurbotBraise,
    alt: "Turbot sauvage rôti sur l'arête avec poireaux brûlés et beurre blanc",
    targetCategory: 'plats',
  },
  {
    id: 'poire-confite',
    title: 'Poire confite sous la cendre',
    price: '14 €',
    description:
      'Poire du verger au miel de châtaignier, crumble de sarrasin torréfié et vanille fumée.',
    image: IMAGES.dishPoireFumee,
    alt: 'Poire du verger confite sous la cendre avec crumble de sarrasin et miel de châtaignier',
    targetCategory: 'desserts',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    label: 'Entrées',
    items: [
      {
        id: 'poireaux-crayons',
        name: 'Poireaux crayons brûlés à la flamme',
        price: '15 €',
        description:
          'Vinaigrette tiède aux noisettes du Piémont, livèche fraîche et œuf parfait.',
        tags: ['Végétarien'],
      },
      {
        id: 'saint-jacques',
        name: 'Saint-Jacques de plongée snackées',
        price: '22 €',
        description:
          'Mousseline de topinambour rôti sous la cendre, lard de Colonnata et huile de sapin.',
        tags: ['Sans gluten'],
      },
      {
        id: 'betterave-sel',
        name: 'Betterave confite en croûte de sel',
        price: '14 €',
        description:
          'Crème fraîche fumée au foin, graines de moutarde fermentées et oxalis pourpre.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'tartare-chevreuil',
        name: 'Tartare de chevreuil au couteau',
        price: '20 €',
        description:
          "Condiment genièvre et airelles, jaune d'œuf confit et pain de seigle grillé.",
      },
      {
        id: 'veloute-courge',
        name: 'Velouté de courge butternut rôtie',
        price: '13 €',
        description:
          "Châtaignes d'Ardèche émiettées, huile de courge torréfiée et noisettes.",
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'maquereau-ligne',
        name: 'Maquereau de ligne mariné & flambé',
        price: '17 €',
        description:
          'Pickles de fenouil sauvage, radis noir croquant et bouillon dashi aux algues.',
        tags: ['Sans gluten'],
      },
    ],
  },
  {
    id: 'plats',
    label: 'Plats à la braise',
    items: [
      {
        id: 'cote-boeuf-45',
        name: 'Côte de bœuf maturée 45 jours',
        price: '42 €',
        description:
          'Bœuf charolais saisi sur braise de chêne, carottes fanes rôties et beurre fumé.',
        tags: ['Sans gluten'],
      },
      {
        id: 'turbot-flamme',
        name: 'Turbot sauvage à la flamme',
        price: '38 €',
        description:
          "Pavé rôti sur l'arête, poireaux brûlés et beurre blanc au citron confit.",
        tags: ['Sans gluten'],
      },
      {
        id: 'celeri-rave',
        name: 'Céleri-rave entier en croûte de cendre',
        price: '26 €',
        description:
          'Jus réduit aux truffes noires du Tricastin, chanterelles et émulsion comté.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'supreme-pintade',
        name: 'Suprême de pintade fermière au sarment',
        price: '31 €',
        description:
          'Peau croustillante laquée au jus de rôti, panais glacés et ail noir.',
        tags: ['Sans gluten'],
      },
      {
        id: 'magret-canard',
        name: 'Magret de canard rôti sur os',
        price: '34 €',
        description:
          'Écorce de châtaigne fumée, figues rôties au vinaigre de vin et jus corsé.',
        tags: ['Sans gluten'],
      },
      {
        id: 'risotto-epeautre',
        name: "Risotto d'épeautre aux cèpes grillés",
        price: '25 €',
        description:
          'Cèpes saisis à la flamme vive, parmesan 24 mois et sauge croustillante.',
        tags: ['Végétarien'],
      },
    ],
  },
  {
    id: 'accompagnements',
    label: 'Accompagnements',
    items: [
      {
        id: 'pommes-grenailles',
        name: 'Pommes grenailles écrasées au feu',
        price: '8 €',
        description:
          'Beurre demi-sel fumé, romarin frais et fleur de sel de Guérande.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'chou-pointu',
        name: 'Chou pointu grillé au miso blanc',
        price: '9 €',
        description:
          'Graines de sésame torréfiées, échalotes croustillantes et zeste de yuzu.',
        tags: ['Végétarien'],
      },
      {
        id: 'salade-herbes',
        name: 'Mesclun & herbes amères du jardin',
        price: '7 €',
        description:
          'Vinaigrette légère au cidre fermier, échalote grise et noix fraîches.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'polenta-cremeuse',
        name: 'Polenta crémeuse au maïs torréfié',
        price: '9 €',
        description:
          'Tomme de montagne fondue et huile infusée aux braises de thym.',
        tags: ['Végétarien', 'Sans gluten'],
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      {
        id: 'poire-cendre',
        name: 'Poire confite sous la cendre',
        price: '14 €',
        description:
          'Miel de châtaignier, crumble de sarrasin torréfié et vanille fumée.',
        tags: ['Végétarien'],
      },
      {
        id: 'tartelette-chocolat',
        name: 'Tartelette chocolat noir & blé noir',
        price: '13 €',
        description:
          'Ganache grand cru 70 %, caramel au beurre fumé et glace au lait ribot.',
        tags: ['Végétarien'],
      },
      {
        id: 'ile-flottante',
        name: 'Île flottante au praliné noisette',
        price: '12 €',
        description:
          'Crème anglaise au foin de montagne et noisettes caramélisées.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'fromages-affines',
        name: 'Assiette de fromages affinés',
        price: '14 €',
        description:
          'Sélection de trois fermiers régionaux et confiture de coing maison.',
        tags: ['Végétarien'],
      },
    ],
  },
  {
    id: 'vins',
    label: 'Vins & Cocktails',
    items: [
      {
        id: 'cote-rotie',
        name: 'Côte-Rôtie « Les Grandes Places »',
        price: '18 € / 92 €',
        description:
          'Syrah de schistes en biodynamie, poivre noir, violette et fumée fine.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'old-fashioned',
        name: 'Old Fashioned à la braise de chêne',
        price: '15 €',
        description:
          "Rye whisky infusé au romarin grillé, érable fumé et bitters d'agrumes.",
      },
      {
        id: 'condrieu',
        name: 'Condrieu « Coteau de Chéry »',
        price: '16 € / 78 €',
        description:
          'Viognier aromatique, abricot sec, amande grillée et belle tension minérale.',
        tags: ['Végétarien', 'Sans gluten'],
      },
      {
        id: 'spritz-fumee',
        name: 'Spritz de saison sans alcool',
        price: '9 €',
        description:
          'Infusion de romarin, jus de pomme trouble, verjus et tonic artisanal.',
        tags: ['Végétarien', 'Sans gluten'],
      },
    ],
  },
];

export const TASTING_MENU = {
  title: 'Menu Dégustation en 5 temps',
  price: '78 €',
  pairingNote: 'Accord mets & vins vivants · + 48 €',
  description:
    "Une traversée complète des récoltes du moment, pensée par Julien Moreau autour du foyer ouvert. Servi pour l'ensemble de la table au dîner.",
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2019',
    title: 'Les premiers dîners dans les vignes',
    description:
      'Après dix ans en brigades étoilées, Julien Moreau quitte les fourneaux classiques pour cuisiner en plein air sur des sarments de vigne en Côte-Rôtie, au plus près des vignerons et des maraîchers.',
  },
  {
    year: '2021',
    title: 'La construction du foyer sur mesure',
    description:
      'En collaboration avec un ferronnier et un potier de la Drôme, la maison conçoit un âtre ouvert en pierre réfractaire et grilles ajustables à la main, pensé pour maîtriser chaque intensité de braise.',
  },
  {
    year: '2023',
    title: 'Ouverture rue des Forges à Lyon',
    description:
      'Terroir & Braise accueille ses premiers convives autour de quarante couverts, avec une cave dédiée aux vins vivants et une carte qui évolue chaque mois selon les récoltes.',
  },
  {
    year: '2025',
    title: 'Un réseau de dix-huit artisans partenaires',
    description:
      "Aujourd'hui, chaque assiette réunit le travail de dix-huit fermes, pêcheurs et boulangers indépendants, unis par le respect des saisons et du goût véritable.",
  },
];

export const PRODUCERS: Producer[] = [
  {
    id: 'roches-blanches',
    kind: 'maraicher',
    role: 'Maraîcher',
    location: '28 km · Coteaux du Lyonnais',
    name: 'Ferme des Roches Blanches',
    specialty: 'Racines anciennes, courges et herbes aromatiques',
    description:
      'Lucie et Thomas Mercier cultivent en agroforesterie plus de quarante variétés anciennes de racines, courges et herbes aromatiques sur les coteaux du Lyonnais.',
  },
  {
    id: 'armement-lecume',
    kind: 'pecheur',
    role: 'Pêcheur',
    location: 'Pêche à la ligne · Bretagne',
    name: "Armement L'Écume",
    specialty: 'Turbots, bars sauvages et Saint-Jacques de plongée',
    description:
      "À bord de son ligneur, Yannick Le Goff pratique une pêche sélective à l'hameçon et expédie chaque matin turbots, bars sauvages et Saint-Jacques de plongée.",
  },
  {
    id: 'levain-vif',
    kind: 'boulanger',
    role: 'Boulanger',
    location: '4 km · Lyon',
    name: 'Fournil du Levain Vif',
    specialty: 'Tourtes de seigle et pains de campagne au bois de hêtre',
    description:
      'Antoine et Claire Vasseur pétrissent des farines paysannes moulues sur pierre et cuisent au bois de hêtre nos tourtes de seigle et pains de campagne au levain naturel.',
  },
];

export const RESTAURANT_INFO = {
  name: 'Terroir & Braise',
  addressLine1: '18 Rue des Forges',
  addressLine2: '69002 Lyon, France',
  phoneDisplay: '+33 4 78 42 19 80',
  phoneHref: 'tel:+33478421980',
  email: 'bonjour@terroiretbraise.fr',
  hoursWeek: 'Mercredi – Samedi',
  hoursWeekDetail: '12h00 – 14h30 · 19h00 – 22h30',
  hoursSunday: 'Dimanche',
  hoursSundayDetail: '12h00 – 15h30',
  hoursClosed: 'Fermé lundi et mardi',
};
