export type PageRoute = 'home' | 'carte' | 'histoire' | 'reserver';

export type MenuCategoryId =
  | 'entrees'
  | 'plats'
  | 'accompagnements'
  | 'desserts'
  | 'vins';

export type DietaryTag = 'Végétarien' | 'Sans gluten';

export interface SignatureDish {
  id: string;
  title: string;
  price: string;
  description: string;
  image: string;
  alt: string;
  targetCategory: MenuCategoryId;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  tags?: DietaryTag[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  items: MenuItem[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export type ProducerKind = 'maraicher' | 'pecheur' | 'boulanger';

export interface Producer {
  id: string;
  kind: ProducerKind;
  role: string;
  name: string;
  location: string;
  specialty: string;
  description: string;
}

export interface ReservationRecord {
  reference: string;
  party: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
}
