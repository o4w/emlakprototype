
export enum PropertyStatus {
  FOR_SALE = 'Satılık',
  FOR_RENT = 'Kiralık',
  SOLD = 'Satıldı',
  RENTED = 'Kiralandı'
}

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  description: string;
  agentName: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId?: string;
  status: 'Yeni' | 'İletişimde' | 'Randevu' | 'Kapatıldı';
  date: string;
}

export interface User {
  username: string;
  fullName: string;
  role: 'admin' | 'agent';
}
