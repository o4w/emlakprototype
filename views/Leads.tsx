
import React from 'react';
import { Lead } from '../types';

const LEADS: Lead[] = [
  { id: '1', name: 'Caner Aydın', email: 'caner@gmail.com', phone: '0532 123 44 55', status: 'Yeni', date: '2024-03-20' },
  { id: '2', name: 'Zeynep Kaya', email: 'zeynep@outlook.com', phone: '0544 555 66 77', status: 'İletişimde', date: '2024-03-19' },
  { id: '3', name: 'Hakan Demir', email: 'hakan@kurumsal.com', phone: '0505 111 22 33', status: 'Randevu', date: '2024-03-18' },
  { id: '4', name: 'Ebru Yıldız', email: 'ebru@gmail.com', phone: '0533 999 00 11', status: 'Kapatıldı', date: '2024-03-15' },
];

const Leads: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Müşteri Adayları (CRM)</h1>
          <p className="text-slate-500">Müşteri taleplerini ve satış süreçlerini takip edin.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
            İçe Aktar (Excel)
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-md">
            Yeni Müşteri
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Müşteri Bilgisi</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">İletişim</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Durum</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarih</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Aksiyon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {LEADS.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-semibold text-slate-900">{lead.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="text-slate-900">{lead.email}</p>
                      <p className="text-slate-500">{lead.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      lead.status === 'Yeni' ? 'bg-blue-100 text-blue-600' :
                      lead.status === 'İletişimde' ? 'bg-amber-100 text-amber-600' :
                      lead.status === 'Randevu' ? 'bg-indigo-100 text-indigo-600' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {lead.date}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors">
                        <i className="fas fa-phone-alt text-xs"></i>
                      </button>
                      <button className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-emerald-100 hover:text-emerald-600 transition-colors">
                        <i className="fas fa-envelope text-xs"></i>
                      </button>
                      <button className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors">
                        <i className="fas fa-ellipsis-h text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
