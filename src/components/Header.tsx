import React from 'react';
import { Fuel, Bot, User, Award, Globe, RefreshCw, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenBot: () => void;
  onOpenLeaderboard: () => void;
  lang: 'en' | 'am';
  onToggleLang: () => void;
  isSimulating: boolean;
  onToggleSimulation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onOpenAuth,
  onOpenBot,
  onOpenLeaderboard,
  lang,
  onToggleLang,
  isSimulating,
  onToggleSimulation,
}) => {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white shadow-xl sticky top-0 z-40 border-b border-emerald-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg shadow-emerald-500/30 flex items-center justify-center transform hover:rotate-6 transition">
            <Fuel className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent">
                {lang === 'am' ? 'ነዳጅ • አዳማ' : 'Nedaj • Adama'}
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                {lang === 'am' ? 'ቀጥታ መረጃ' : 'Live Tracker'}
              </span>
            </div>
            <p className="text-xs text-slate-300 hidden sm:block">
              {lang === 'am' ? 'የአዳማ ከተማ የነዳጅ ማደያዎች መቆጣጠሪያ' : 'Adama City Real-Time Gas Station & Crowd Monitor'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Simulation Toggle */}
          <button
            onClick={onToggleSimulation}
            title={isSimulating ? "Simulation Active (Click to pause)" : "Enable live simulation"}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition border ${
              isSimulating
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'text-yellow-400' : 'text-slate-400'}`} />
            <span>{isSimulating ? 'Live Feed On' : 'Auto-Simulate'}</span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 rounded-xl text-xs sm:text-sm font-medium border border-slate-700 transition"
            title="Switch Language (English / Amharic)"
          >
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'am' ? 'English' : 'አማርኛ'}</span>
          </button>

          {/* Leaderboard */}
          <button
            onClick={onOpenLeaderboard}
            className="p-2 sm:px-3 sm:py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 rounded-xl text-xs sm:text-sm font-medium border border-slate-700 transition flex items-center gap-1.5"
            title="Fuel Heroes Leaderboard"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span className="hidden lg:inline">{lang === 'am' ? 'ጀግኖች' : 'Heroes'}</span>
          </button>

          {/* NedajBot AI Assistant */}
          <button
            onClick={onOpenBot}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-emerald-900/30 transition transform active:scale-95"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">NedajBot</span>
          </button>

          {/* User Profile / Login */}
          <button
            onClick={onOpenAuth}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition border ${
              currentUser
                ? 'bg-emerald-900/60 border-emerald-700 text-emerald-200 hover:bg-emerald-900'
                : 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/20'
            }`}
          >
            <User className="w-4 h-4" />
            <span className="max-w-[100px] truncate">
              {currentUser ? currentUser.name : (lang === 'am' ? 'ግባ' : 'Sign In')}
            </span>
            {currentUser && (
              <span className="px-1.5 py-0.5 bg-emerald-500 text-emerald-950 font-bold text-xs rounded-md">
                {currentUser.points}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
};
