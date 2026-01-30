
import React, { useState } from 'react';
import { Property, PropertyStatus } from '../types';

const INITIAL_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Modern Boğaz Manzaralı Rezidans',
    location: 'Beşiktaş, İstanbul',
    price: 15500000,
    status: PropertyStatus.FOR_SALE,
    bedrooms: 3,
    bathrooms: 2,
    area: 165,
    image: 'https://picsum.photos/seed/realestate1/800/600',
    description: 'Şehrin kalbinde, eşsiz boğaz manzarasına sahip ultra lüks daire.',
    agentName: 'Mehmet Yılmaz'
  },
  {
    id: '2',
    title: 'Zekeriyaköy Geniş Bahçeli Villa',
    location: 'Sarıyer, İstanbul',
    price: 45000,
    status: PropertyStatus.FOR_RENT,
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    image: 'https://picsum.photos/seed/realestate2/800/600',
    description: 'Doğa ile iç içe, özel havuzlu ve geniş peyzaj alanlı malikane.',
    agentName: 'Mehmet Yılmaz'
  },
  {
    id: '3',
    title: 'Nişantaşı Klasik Apartman Dairesi',
    location: 'Şişli, İstanbul',
    price: 8900000,
    status: PropertyStatus.FOR_SALE,
    bedrooms: 2,
    bathrooms: 1,
    area: 110,
    image: 'https://picsum.photos/seed/realestate3/800/600',
    description: 'Tarihi dokusu korunmuş, yüksek tavanlı butik yaşam alanı.',
    agentName: 'Mehmet Yılmaz'
  },
  {
    id: '4',
    title: 'Kadıköy Merkezi Ofis Katı',
    location: 'Kadıköy, İstanbul',
    price: 22000,
    status: PropertyStatus.FOR_RENT,
    bedrooms: 0,
    bathrooms: 2,
    area: 180,
    image: 'https://picsum.photos/seed/realestate4/800/600',
    description: 'Ulaşım akslarının tam merkezinde, geniş kullanım alanlı ticari mülk.',
    agentName: 'Mehmet Yılmaz'
  }
];

const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [filter, setFilter] = useState('Hepsi');

  const filteredProperties = filter === 'Hepsi' 
    ? properties 
    : properties.filter(p => p.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Portföy Yönetimi</h1>
          <p className="text-slate-500">Aktif ilanlarınızı ve mülk durumlarını yönetin.</p>
        </div>
        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20">
          <i className="fas fa-plus"></i> Yeni İlan Ekle
        </button>
      </div>

      <div className="flex flex-wrap gap-2 pb-2">
        {['Hepsi', PropertyStatus.FOR_SALE, PropertyStatus.FOR_RENT, PropertyStatus.SOLD, PropertyStatus.RENTED].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === status 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-xl transition-all flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={property.image} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  property.status === PropertyStatus.FOR_SALE ? 'bg-blue-600 text-white' : 'bg-emerald-500 text-white'
                }`}>
                  {property.status}
                </span>
              </div>
              <button className="absolute top-4 right-4 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-700 hover:bg-white transition-colors">
                <i className="far fa-heart"></i>
              </button>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-lg text-slate-900 line-clamp-1 mb-1">{property.title}</h3>
              <p className="text-slate-500 text-sm flex items-center gap-1 mb-4">
                <i className="fas fa-map-marker-alt text-slate-400"></i> {property.location}
              </p>
              
              <div className="grid grid-cols-3 gap-2 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="text-center">
                  <p className="text-xs text-slate-400 font-medium">Oda</p>
                  <p className="text-sm font-bold text-slate-700">{property.bedrooms}+1</p>
                </div>
                <div className="text-center border-x border-slate-200">
                  <p className="text-xs text-slate-400 font-medium">Banyo</p>
                  <p className="text-sm font-bold text-slate-700">{property.bathrooms}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400 font-medium">Alan</p>
                  <p className="text-sm font-bold text-slate-700">{property.area}m²</p>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                <p className="text-xl font-extrabold text-blue-600">
                  {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(property.price)}
                </p>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Düzenle">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Sil">
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Properties;
