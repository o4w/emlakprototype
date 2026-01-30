
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

const data = [
  { name: 'Ocak', satis: 4, kiralama: 12 },
  { name: 'Şubat', satis: 7, kiralama: 15 },
  { name: 'Mart', satis: 5, kiralama: 10 },
  { name: 'Nisan', satis: 9, kiralama: 18 },
  { name: 'Mayıs', satis: 12, kiralama: 22 },
  { name: 'Haziran', satis: 8, kiralama: 14 },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: string; color: string }> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white text-xl shadow-lg`}>
        <i className={`fas ${icon}`}></i>
      </div>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
        {trend}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hoş Geldin, Mehmet 👋</h1>
          <p className="text-slate-500">Bugün portföyünde neler olup bittiğine göz at.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium flex items-center gap-2">
            <i className="fas fa-download"></i> Rapor İndir
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2 shadow-md">
            <i className="fas fa-plus"></i> Yeni İlan Ekle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Aktif İlanlar" value="42" trend="+12%" icon="fa-building" color="bg-blue-600" />
        <StatCard title="Aylık Ciro" value="₺145.200" trend="+8.4%" icon="fa-wallet" color="bg-emerald-600" />
        <StatCard title="Yeni Müşteriler" value="28" trend="+24%" icon="fa-user-plus" color="bg-indigo-600" />
        <StatCard title="Görüşme Bekleyen" value="15" trend="-2%" icon="fa-clock" color="bg-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 text-lg">Satış & Kiralama Performansı</h3>
            <select className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
              <option>Son 6 Ay</option>
              <option>Son 1 Yıl</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="satis" name="Satış" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kiralama" name="Kiralama" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 text-lg">Randevu Yoğunluğu</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">Tüm Takvim</button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="kiralama" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorArea)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-lg">Son Aktiviteler</h3>
          <button className="text-slate-500 text-sm hover:text-slate-800 transition-colors">Hepsini Gör</button>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { action: 'Yeni İlan', target: 'Beşiktaşta Lüks 3+1 Daire', user: 'Ahmet K.', time: '2 saat önce', color: 'bg-blue-100 text-blue-600' },
            { action: 'Randevu', target: 'Zekeriyaköy Villa Gezisi', user: 'Selim V.', time: '5 saat önce', color: 'bg-amber-100 text-amber-600' },
            { action: 'Satış', target: 'Kadıköy İş Merkezi No: 4', user: 'Ayşe M.', time: 'Yerin', color: 'bg-emerald-100 text-emerald-600' },
            { action: 'Lead', target: 'Yeni Müşteri Talebi', user: 'Bora T.', time: 'Dün', color: 'bg-purple-100 text-purple-600' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${item.color}`}>
                  {item.action}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.target}</p>
                  <p className="text-xs text-slate-500">Sorumlu: {item.user}</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
