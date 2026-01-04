
import React from 'react';

const Header: React.FC = () => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  return (
    <header className="bg-white/70 backdrop-blur-xl border-b border-stone-100 py-4 sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-stone-900 rounded-2xl flex items-center justify-center shadow-lg shadow-stone-200 rotate-3 transition-transform hover:rotate-0">
            <span className="text-white font-bold text-xl italic -rotate-3 transition-transform">C</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-stone-900 tracking-tighter leading-none">
              Conexa<span className="text-stone-300 font-medium">One</span>
            </h1>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-1">Gestão Humanizada</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-stone-800 leading-none">{getGreeting()}, Augusto! 👋</p>
            <p className="text-[10px] text-stone-400 font-medium mt-1">Sua jornada está indo bem.</p>
          </div>
          <div className="relative group">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all cursor-pointer overflow-hidden">
               <span className="text-stone-900 font-black text-xl tracking-tighter select-none">A</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
