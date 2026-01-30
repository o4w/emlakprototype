
import React from 'react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
}

const Navbar: React.FC<NavbarProps> = ({ user }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4 lg:hidden">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
          <i className="fas fa-home text-white"></i>
        </div>
      </div>

      <div className="relative max-w-md w-full hidden md:block">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
          <i className="fas fa-search"></i>
        </span>
        <input 
          type="text" 
          placeholder="İlan No, Müşteri veya Adres ara..." 
          className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
          <i className="fas fa-bell"></i>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">{user?.fullName}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>
          <img 
            src={`https://ui-avatars.com/api/?name=${user?.fullName}&background=2563eb&color=fff`} 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
