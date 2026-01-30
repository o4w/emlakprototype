
import React, { useState } from 'react';
import { generatePropertyDescription } from '../services/geminiService';

const AISettings: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [form, setForm] = useState({
    type: 'Daire',
    location: 'Beşiktaş, Barbaros Blv.',
    rooms: 3,
    area: 120,
    features: ['Ebeveyn Banyosu', 'Yerden Isıtma', 'Otopark', 'Yüksek Tavan']
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const desc = await generatePropertyDescription(form);
      setResult(desc || '');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-blue-500/20">
          <i className="fas fa-robot text-2xl text-white"></i>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">AI İlan Asistanı</h1>
        <p className="text-slate-500">Google Gemini tabanlı yapay zeka ile profesyonel ilan açıklamaları oluşturun.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 mb-4">Mülk Detayları</h3>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Emlak Tipi</label>
            <input 
              type="text" 
              value={form.type}
              onChange={(e) => setForm({...form, type: e.target.value})}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Oda Sayısı</label>
              <input 
                type="number" 
                value={form.rooms}
                onChange={(e) => setForm({...form, rooms: parseInt(e.target.value)})}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Metrekare (m²)</label>
              <input 
                type="number" 
                value={form.area}
                onChange={(e) => setForm({...form, area: parseInt(e.target.value)})}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Konum</label>
            <input 
              type="text" 
              value={form.location}
              onChange={(e) => setForm({...form, location: e.target.value})}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <i className="fas fa-circle-notch fa-spin"></i>
            ) : (
              <i className="fas fa-wand-magic-sparkles"></i>
            )}
            Açıklama Oluştur
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Sonuç</h3>
            {result && (
              <button 
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
              >
                <i className="far fa-copy"></i> Kopyala
              </button>
            )}
          </div>
          <div className="p-6 flex-1 bg-slate-50/30 overflow-y-auto">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
                </div>
                <p className="text-sm">Gemini AI mükemmel bir ilan yazıyor...</p>
              </div>
            ) : result ? (
              <div className="whitespace-pre-wrap text-slate-700 text-sm leading-relaxed prose prose-slate">
                {result}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 text-center">
                <i className="fas fa-pen-nib text-3xl"></i>
                <p className="text-sm max-w-[200px]">Detayları girin ve "Açıklama Oluştur" butonuna basın.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISettings;
