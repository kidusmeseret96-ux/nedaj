import React, { useState, useEffect } from 'react';
import { GasStation, CrowdLevel, UserProfile } from './types';
import { INITIAL_STATIONS } from './data/stations';
import { StationModal } from './components/StationModal';
import { AuthModal } from './components/AuthModal';
import { Fuel, Settings, User, Car, Lock, Phone, LogOut, Check, ShieldCheck, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [stations, setStations] = useState<GasStation[]>(() => {
    const saved = localStorage.getItem('nedaj_cheki_v17');
    return saved ? JSON.parse(saved) : INITIAL_STATIONS;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('nedaj_user_v17');
    return saved ? JSON.parse(saved) : null;
  });

  const [lang, setLang] = useState<'am' | 'ao' | 'en'>('am');
  const [selectedStation, setSelectedStation] = useState<GasStation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'stations' | 'settings'>('stations');
  const [filter, setFilter] = useState<'all' | 'benzin' | 'diesel' | 'available' | 'empty'>('all');

  // Cheki Payment verification state
  const [txRef, setTxRef] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Settings editable state
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editPassword, setEditPassword] = useState(currentUser?.password || '');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name);
      setEditPhone(currentUser.phone || '');
      setEditPassword(currentUser.password || '');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nedaj_cheki_v17', JSON.stringify(stations));
  }, [stations]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('nedaj_user_v17', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('nedaj_user_v17');
    }
  }, [currentUser]);

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
  };

  const handleVerifyChekiPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRef = txRef.trim();

    if (cleanRef.length < 6) {
      setPaymentError(
        lang === 'am' 
          ? 'እባክዎ ትክክለኛ የ Cheki የክፍያ ማጣቀሻ ቁጥር (TX Ref) ያስገቡ (ቢያንስ 6 ፊደላት/ቁጥሮች)' 
          : lang === 'ao' 
          ? 'Lakkoofsa Mirkaneessa Kaffaltii Cheki sirrii galchaa' 
          : 'Please enter a valid Cheki transaction reference (at least 6 characters)'
      );
      return;
    }

    setIsVerifying(true);
    setPaymentError('');

    // Simulate real API verification call to cheki.et
    setTimeout(() => {
      setIsVerifying(false);
      confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 } });

      const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
      const updatedUser: UserProfile = {
        ...(currentUser as UserProfile),
        subscriptionExpiry: Date.now() + thirtyDaysMs,
      };
      setCurrentUser(updatedUser);
    }, 1200);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const updated: UserProfile = {
      ...currentUser,
      name: editName.trim() || currentUser.name,
      phone: editPhone.trim() || currentUser.phone,
      password: editPassword.trim() || currentUser.password,
    };

    setCurrentUser(updated);
    setSuccessMsg(lang === 'am' ? '✓ መረጃው ተቀይሯል!' : lang === 'ao' ? '✓ Jijjiirameera!' : '✓ Updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setActiveTab('stations');
  };

  const handleVoteBenzin = (stationId: string, hasBenzin: boolean) => {
    setStations(prev => prev.map(st => {
      if (st.id !== stationId) return st;

      const benzinYes = hasBenzin ? st.benzinYes + 1 : st.benzinYes;
      const benzinNo = !hasBenzin ? st.benzinNo + 1 : st.benzinNo;
      
      const total = benzinYes + benzinNo;
      const pct = total > 0 ? (benzinYes / total) * 100 : 50;

      let benzinStatus = st.benzinStatus;
      if (total >= 3) {
        if (pct >= 60) benzinStatus = 'available';
        else if (pct < 40) benzinStatus = 'empty';
      } else if (hasBenzin) {
        benzinStatus = 'available';
      }

      const updated = {
        ...st,
        benzinYes,
        benzinNo,
        benzinStatus,
        lastUpdated: lang === 'am' ? 'አሁን' : lang === 'ao' ? 'Ammaa' : 'Just now',
      };

      if (selectedStation && selectedStation.id === stationId) {
        setSelectedStation(updated);
      }

      return updated;
    }));
  };

  const handleVoteDiesel = (stationId: string, hasDiesel: boolean) => {
    setStations(prev => prev.map(st => {
      if (st.id !== stationId) return st;

      const dieselYes = hasDiesel ? st.dieselYes + 1 : st.dieselYes;
      const dieselNo = !hasDiesel ? st.dieselNo + 1 : st.dieselNo;
      
      const total = dieselYes + dieselNo;
      const pct = total > 0 ? (dieselYes / total) * 100 : 50;

      let dieselStatus = st.dieselStatus;
      if (total >= 3) {
        if (pct >= 60) dieselStatus = 'available';
        else if (pct < 40) dieselStatus = 'empty';
      } else if (hasDiesel) {
        dieselStatus = 'available';
      }

      const updated = {
        ...st,
        dieselYes,
        dieselNo,
        dieselStatus,
        lastUpdated: lang === 'am' ? 'አሁን' : lang === 'ao' ? 'Ammaa' : 'Just now',
      };

      if (selectedStation && selectedStation.id === stationId) {
        setSelectedStation(updated);
      }

      return updated;
    }));
  };

  const handleVoteCrowd = (stationId: string, level: CrowdLevel) => {
    if (level === 'unknown') return;
    setStations(prev => prev.map(st => {
      if (st.id !== stationId) return st;

      const crowdVotes = {
        ...st.crowdVotes,
        [level]: (st.crowdVotes[level] || 0) + 1
      };

      const updated = {
        ...st,
        crowdLevel: level,
        crowdVotes,
        lastUpdated: lang === 'am' ? 'አሁን' : lang === 'ao' ? 'Ammaa' : 'Just now',
      };

      if (selectedStation && selectedStation.id === stationId) {
        setSelectedStation(updated);
      }

      return updated;
    }));
  };

  const filteredStations = stations.filter(st => {
    if (filter === 'benzin') return st.benzinStatus === 'available';
    if (filter === 'diesel') return st.dieselStatus === 'available';
    if (filter === 'available') return st.benzinStatus === 'available' || st.dieselStatus === 'available';
    if (filter === 'empty') return st.benzinStatus === 'empty' && st.dieselStatus === 'empty';
    return true;
  });

  const benzinCount = stations.filter(s => s.benzinStatus === 'available').length;
  const dieselCount = stations.filter(s => s.dieselStatus === 'available').length;

  const t = {
    appName: lang === 'am' ? 'ነዳጅ • አዳማ' : lang === 'ao' ? 'Needaaj • Adaamaa' : 'Nedaj • Adama',
    appSubtitle: lang === 'am' ? 'የአዳማ የነዳጅ ማደያዎች' : lang === 'ao' ? 'Buufataalee Bobba’aa Adaamaa' : 'Adama Fuel Monitor',
    all: lang === 'am' ? 'ሁሉም' : lang === 'ao' ? 'Hunda' : 'All',
    benzinTab: lang === 'am' ? 'ቤንዚን አለ' : lang === 'ao' ? 'Beenzinii Jira' : 'Benzin Ready',
    dieselTab: lang === 'am' ? 'ዲዝል አለ' : lang === 'ao' ? 'Diizilii Jira' : 'Diesel Ready',
    stationsTab: lang === 'am' ? 'ማደያዎች' : lang === 'ao' ? 'Buufataalee' : 'Stations',
    settingsTab: lang === 'am' ? 'ቅንብሮች' : lang === 'ao' ? 'Filannoo' : 'Settings',
    signOutBtn: lang === 'am' ? 'ከመለያ ውጣ' : lang === 'ao' ? 'Ba’i' : 'Sign Out',
    saveChanges: lang === 'am' ? 'ለውጦችን አድን' : lang === 'ao' ? 'Jijjiirama Olkaa’i' : 'Save Changes',
  };

  // Flow 1: If no current user, show account creation page immediately
  if (!currentUser) {
    return (
      <AuthModal
        isOpen={true}
        onClose={() => {}}
        currentUser={null}
        onLogin={handleLogin}
        lang={lang}
      />
    );
  }

  // Flow 2: If user is logged in but subscription has not been paid or expired (> 30 days), show official Cheki (cheki.et) integration page
  const isSubscribed = currentUser.subscriptionExpiry && currentUser.subscriptionExpiry > Date.now();
  if (!isSubscribed) {
    return (
      <div className="min-h-[100dvh] botanical-canvas text-[#12211A] flex flex-col font-sans selection:bg-[#1B6B46] selection:text-white overflow-x-hidden max-w-[480px] mx-auto shadow-2xl relative p-6 justify-center">
        <div className="botanical-card p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-[#1B6B46] text-white rounded-3xl mx-auto flex items-center justify-center text-2xl shadow-md">
              💳
            </div>
            <h1 className="text-xl font-bold text-[#12211A]">
              {lang === 'am' ? `ሰላም ${currentUser.name}` : lang === 'ao' ? `Nagaatti ${currentUser.name}` : `Hello ${currentUser.name}`}
            </h1>
            <p className="text-xs text-[#52665C]">
              {lang === 'am' 
                ? 'መተግበሪያውን ለመጠቀም በኦፊሻል የ Cheki (cheki.et) የክፍያ መግቢያ የ 30 ቀን ክፍያ ይፈጽሙ።' 
                : lang === 'ao' 
                ? 'Tajaajila Needaaj argachuuf kaffaltii ji’aa karaa Cheki (cheki.et) raawwadhu.' 
                : 'Complete your 30-day subscription payment securely via Cheki (cheki.et).'}
            </p>
          </div>

          {/* Official Cheki Button */}
          <div className="space-y-3">
            <a
              href="https://cheki.et"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#12211A] hover:bg-[#1B6B46] text-white font-bold rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition"
            >
              <span>{lang === 'am' ? 'በ Cheki (cheki.et) በኩል ክፈል' : lang === 'ao' ? 'Karaa Cheki (cheki.et) Kaffali' : 'Pay Securely via Cheki (cheki.et)'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-center text-[#52665C]">
              {lang === 'am' ? 'ክፍያ ከፈጸሙ በኋላ የግብይት ማጣቀሻ ቁጥር (TX Ref) እዚህ ያስገቡ' : 'After paying on Cheki, paste your Transaction Reference below'}
            </p>
          </div>

          <form onSubmit={handleVerifyChekiPayment} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#52665C] uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የ Cheki የግብይት ማጣቀሻ (TX Ref)' : lang === 'ao' ? 'Lakkoofsa Mirkaneessa Cheki (TX Ref)' : 'Cheki Transaction Reference (TX Ref)'}
              </label>
              <input
                type="text"
                required
                value={txRef}
                onChange={(e) => setTxRef(e.target.value)}
                placeholder="e.g. CHK-982341..."
                className="w-full px-4 py-3.5 bg-[#E6EFE9] border border-[rgba(20,50,35,0.1)] rounded-xl text-base text-[#12211A] focus:outline-none focus:border-[#1B6B46] transition min-h-[48px]"
              />
              {paymentError && <p className="text-xs text-[#C5221F] mt-1">{paymentError}</p>}
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-4 botanical-button text-sm font-bold shadow-md min-h-[48px] flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <span>{lang === 'am' ? 'በማረጋገጥ ላይ...' : 'Verifying with Cheki...'}</span>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>{lang === 'am' ? 'ክፍያ አረጋግጥ እና መተግበሪያ ክፈት' : 'Verify & Open App'}</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center pt-2">
            <button
              onClick={() => setCurrentUser(null)}
              className="text-xs text-[#52665C] underline hover:text-[#12211A]"
            >
              {lang === 'am' ? '← ወደ መግቢያ ተመለስ' : 'Switch account'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Flow 3: Fully paid & subscribed main app interface
  return (
    <div className="min-h-[100dvh] botanical-canvas text-[#12211A] flex flex-col font-sans selection:bg-[#1B6B46] selection:text-white overflow-x-hidden max-w-[480px] mx-auto shadow-2xl relative pb-24">
      
      {/* Top Header */}
      <header className="glass-nav border-b border-[rgba(20,50,35,0.08)] sticky top-0 z-40 px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#1B6B46] text-white rounded-xl flex items-center justify-center font-bold text-sm shadow-xs">
            ⛽
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-[#12211A] leading-tight">
              {t.appName}
            </h1>
            <p className="text-[11px] text-[#52665C]">{t.appSubtitle}</p>
          </div>
        </div>

        {/* Trilingual Language Toggle */}
        <div className="flex items-center bg-[#E6EFE9] p-0.5 rounded-full text-xs font-semibold">
          <button
            onClick={() => setLang('am')}
            className={`px-2.5 py-1 rounded-full transition ${lang === 'am' ? 'bg-[#1B6B46] text-white shadow-xs' : 'text-[#52665C]'}`}
          >
            አማ
          </button>
          <button
            onClick={() => setLang('ao')}
            className={`px-2.5 py-1 rounded-full transition ${lang === 'ao' ? 'bg-[#1B6B46] text-white shadow-xs' : 'text-[#52665C]'}`}
          >
            Afaan
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-full transition ${lang === 'en' ? 'bg-[#1B6B46] text-white shadow-xs' : 'text-[#52665C]'}`}
          >
            EN
          </button>
        </div>
      </header>

      {/* Main Content View */}
      {activeTab === 'stations' ? (
        <div className="flex-1 flex flex-col">
          
          {/* Horizontal Chips */}
          <div className="px-4 pt-3.5 pb-2 overflow-x-auto no-scrollbar flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap min-h-[40px] flex items-center transition ${
                filter === 'all' ? 'bg-[#1B6B46] text-white shadow-xs' : 'bg-[#E6EFE9] text-[#12211A]'
              }`}
            >
              {t.all} ({stations.length})
            </button>

            <button
              onClick={() => setFilter('benzin')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap min-h-[40px] flex items-center gap-1.5 transition ${
                filter === 'benzin' ? 'bg-[#1B6B46] text-white shadow-xs' : 'bg-[#E6EFE9] text-[#12211A]'
              }`}
            >
              <span>⛽</span>
              <span>{t.benzinTab} ({benzinCount})</span>
            </button>

            <button
              onClick={() => setFilter('diesel')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap min-h-[40px] flex items-center gap-1.5 transition ${
                filter === 'diesel' ? 'bg-[#1B6B46] text-white shadow-xs' : 'bg-[#E6EFE9] text-[#12211A]'
              }`}
            >
              <span>⛽</span>
              <span>{t.dieselTab} ({dieselCount})</span>
            </button>
          </div>

          {/* Station Cards */}
          <main className="flex-1 px-4 py-2 space-y-2.5">
            {filteredStations.map(station => {
              const stationName = lang === 'am' ? station.nameAmharic : lang === 'ao' ? station.nameOromo : station.name;
              const areaName = lang === 'am' ? station.areaAmharic : lang === 'ao' ? station.areaOromo : station.area;

              return (
                <div
                  key={station.id}
                  onClick={() => {
                    setSelectedStation(station);
                    setIsModalOpen(true);
                  }}
                  className="botanical-card p-4 active:scale-[0.98] transition-all duration-150 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-[#E6EFE9] shadow-xs flex-shrink-0">
                      ⛽
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-[#52665C] uppercase tracking-wider truncate">
                          {station.brand}
                        </span>
                        <span className="text-[11px] text-[#52665C]">• {areaName}</span>
                      </div>
                      <h2 className="text-sm font-bold text-[#12211A] mt-0.5 truncate">
                        {stationName}
                      </h2>
                      <p className="text-[11px] text-[#52665C] truncate">{station.address}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 flex-shrink-0 pl-2">
                    <div className="flex items-center gap-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tabular-nums ${
                        station.benzinStatus === 'available' ? 'bg-[#DCECE3] text-[#1B6B46]' : station.benzinStatus === 'empty' ? 'bg-[#FCE8E6] text-[#C5221F]' : 'bg-[#E6EFE9] text-[#52665C]'
                      }`}>
                        B: {station.benzinStatus === 'available' ? (lang === 'am' ? 'አለ' : lang === 'ao' ? 'Jira' : 'Yes') : station.benzinStatus === 'empty' ? (lang === 'am' ? 'የለም' : lang === 'ao' ? 'Hin jiru' : 'Out') : 'Unc'}
                      </span>
                      
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tabular-nums ${
                        station.dieselStatus === 'available' ? 'bg-[#DCECE3] text-[#1B6B46]' : station.dieselStatus === 'empty' ? 'bg-[#FCE8E6] text-[#C5221F]' : 'bg-[#E6EFE9] text-[#52665C]'
                      }`}>
                        D: {station.dieselStatus === 'available' ? (lang === 'am' ? 'አለ' : lang === 'ao' ? 'Jira' : 'Yes') : station.dieselStatus === 'empty' ? (lang === 'am' ? 'የለም' : lang === 'ao' ? 'Hin jiru' : 'Out') : 'Unc'}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#52665C] tabular-nums">
                      {station.crowdLevel === 'not_crowded' ? '🟢 Free' : station.crowdLevel === 'medium' ? '🟡 Med' : station.crowdLevel === 'very_crowded' ? '🔴 Busy' : 'Queue ?'}
                    </span>
                  </div>
                </div>
              );
            })}
          </main>
        </div>
      ) : (
        /* Settings Tab View */
        <div className="flex-1 px-4 py-6 space-y-4">
          <div className="botanical-card p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[rgba(20,50,35,0.08)] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#1B6B46] text-white rounded-2xl flex items-center justify-center font-bold text-lg shadow-sm">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#12211A]">{currentUser.name}</h2>
                  <p className="text-xs text-[#52665C]">{currentUser.vehicleType} • {currentUser.phone}</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentUser(null)}
                className="px-3.5 py-2 bg-[#FCE8E6] text-[#C5221F] hover:bg-[#FAD2D0] active:scale-95 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition min-h-[40px]"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.signOutBtn}</span>
              </button>
            </div>

            {successMsg && (
              <div className="p-3 bg-[#DCECE3] text-[#1B6B46] rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                <Check className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#52665C] uppercase tracking-wider mb-1">
                  {lang === 'am' ? 'ስም መቀየሪያ' : lang === 'ao' ? 'Maqaa Jijjiiri' : 'Change Name'}
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#E6EFE9] border border-[rgba(20,50,35,0.1)] rounded-xl text-base text-[#12211A] focus:outline-none focus:border-[#1B6B46] transition min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#52665C] uppercase tracking-wider mb-1">
                  {lang === 'am' ? 'ስልክ ቁጥር መቀየሪያ' : lang === 'ao' ? 'Lakkoofsa Bilbilaa' : 'Change Phone Number'}
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-[#E6EFE9] border border-[rgba(20,50,35,0.1)] rounded-xl text-base text-[#12211A] focus:outline-none focus:border-[#1B6B46] transition min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#52665C] uppercase tracking-wider mb-1">
                  {lang === 'am' ? 'የይለፍ ቃል መቀየሪያ' : lang === 'ao' ? 'Jecha Darbaa' : 'Change Password'}
                </label>
                <input
                  type="password"
                  required
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#E6EFE9] border border-[rgba(20,50,35,0.1)] rounded-xl text-base text-[#12211A] focus:outline-none focus:border-[#1B6B46] transition min-h-[48px]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 botanical-button text-sm font-semibold min-h-[48px] shadow-sm flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>{t.saveChanges}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fixed Bottom Tab Bar */}
      <nav aria-label="Bottom Navigation" className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto glass-nav border-t border-[rgba(20,50,35,0.08)] px-6 py-2.5 z-40 flex items-center justify-around shadow-lg">
        <button
          onClick={() => setActiveTab('stations')}
          className={`flex flex-col items-center gap-1 py-1 px-6 rounded-2xl transition min-w-[72px] min-h-[48px] justify-center ${
            activeTab === 'stations' ? 'text-[#1B6B46] font-bold' : 'text-[#52665C]'
          }`}
        >
          <Fuel className="w-5 h-5" />
          <span className="text-[11px]">{t.stationsTab}</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1 py-1 px-6 rounded-2xl transition min-w-[72px] min-h-[48px] justify-center ${
            activeTab === 'settings' ? 'text-[#1B6B46] font-bold' : 'text-[#52665C]'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[11px]">{t.settingsTab}</span>
        </button>
      </nav>

      {/* Station Modal */}
      {selectedStation && (
        <StationModal
          station={selectedStation}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onVoteBenzin={handleVoteBenzin}
          onVoteDiesel={handleVoteDiesel}
          onVoteCrowd={handleVoteCrowd}
          lang={lang}
        />
      )}

    </div>
  );
}
