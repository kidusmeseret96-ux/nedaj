import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { X, Car } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  lang: 'am' | 'ao' | 'en';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  lang,
}) => {
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [password, setPassword] = useState(currentUser?.password || '');
  const [vehicleType, setVehicleType] = useState(currentUser?.vehicleType || 'Personal Car');
  const [fuelPreference, setFuelPreference] = useState<'Benzin' | 'Diesel'>(
    currentUser?.fuelPreference || 'Benzin'
  );

  useEffect(() => {
    if (vehicleType === 'Motor' || vehicleType === 'Bajaj') {
      setFuelPreference('Benzin');
    } else if (vehicleType === 'Heavy Truck') {
      setFuelPreference('Diesel');
    }
  }, [vehicleType]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !password.trim()) return;

    const user: UserProfile = {
      name: name.trim(),
      phone: phone.trim(),
      password: password.trim(),
      vehicleType,
      fuelPreference,
      points: currentUser?.points || 10,
      badge: currentUser?.badge || 'Driver Scout',
      reportsCount: currentUser?.reportsCount || 0,
      subscriptionExpiry: currentUser?.subscriptionExpiry || 0,
    };
    onLogin(user);
    onClose();
  };

  const isLockedFuel = vehicleType === 'Motor' || vehicleType === 'Bajaj' || vehicleType === 'Heavy Truck';

  const t = {
    title: lang === 'am' ? 'የአሽከርካሪ መግቢያ' : lang === 'ao' ? 'Galmeessa Konkolaachisaa' : 'Driver Sign In',
    subtitle: lang === 'am' ? 'ስልክ፣ የይለፍ ቃል እና ተሽከርካሪ' : lang === 'ao' ? 'Bilbila, jecha darbaa fi konkolaataa' : 'Phone, password & vehicle setup',
    name: lang === 'am' ? 'ስም (Name)' : lang === 'ao' ? 'Maqaa' : 'Name',
    phone: lang === 'am' ? 'ስልክ ቁጥር (Phone)' : lang === 'ao' ? 'Lakkoofsa Bilbilaa' : 'Phone Number',
    password: lang === 'am' ? 'የይለፍ ቃል (Password)' : lang === 'ao' ? 'Jecha Darbaa' : 'Password',
    vehicle: lang === 'am' ? 'ተሽከርካሪ (Vehicle)' : lang === 'ao' ? 'Gosa Konkolaataa' : 'Vehicle Type',
    fuel: lang === 'am' ? 'የነዳጅ ዓይነት (Fuel)' : lang === 'ao' ? 'Gosa Bobba’aa' : 'Fuel Type',
    autoSelected: lang === 'am' ? 'በራስ ሰር የተመረጠ' : lang === 'ao' ? 'Ofiin kan filatame' : 'Auto-selected',
    submit: lang === 'am' ? 'ግባ / መዝግብ' : lang === 'ao' ? 'Galmaa’i' : 'Sign In & Save',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full shadow-2xl border border-[rgba(0,0,0,0.08)] overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 relative border-b border-[rgba(0,0,0,0.06)] bg-[#F5F5F7] flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#E8E8ED] hover:bg-[#D2D2D7] active:scale-95 text-[#1D1D1F] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0071E3] text-white rounded-2xl flex items-center justify-center shadow-xs">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1D1D1F]">{t.title}</h2>
              <p className="text-xs text-[#6E6E73]">{t.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Form - Scrollable */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-1">
              {t.name}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dawit Kebede"
              className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl text-base text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition min-h-[48px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-1">
              {t.phone}
            </label>
            <input
              type="tel"
              inputMode="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+251 9..."
              className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl text-base text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition min-h-[48px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-1">
              {t.password}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl text-base text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition min-h-[48px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-1">
              {t.vehicle}
            </label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl text-base text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition min-h-[48px]"
            >
              <option value="Personal Car">{lang === 'am' ? 'የግል መኪና (Personal Car)' : lang === 'ao' ? 'Konkolaataa Dhuunfaa (Personal Car)' : 'Personal Car'}</option>
              <option value="Bajaj">{lang === 'am' ? 'ባጃጅ (Bajaj)' : lang === 'ao' ? 'Baajaajii (Bajaj)' : 'Bajaj'}</option>
              <option value="Taxi / Mini Bus">{lang === 'am' ? 'ታክሲ / ሚኒባስ (Taxi)' : lang === 'ao' ? 'Taaksii / Mini Bus' : 'Taxi / Mini Bus'}</option>
              <option value="Motor">{lang === 'am' ? 'ሞተርሳይክል (Motor)' : lang === 'ao' ? 'Mootarii (Motorcycle)' : 'Motorcycle'}</option>
              <option value="Heavy Truck">{lang === 'am' ? 'ጭነት መኪና (Heavy Truck)' : lang === 'ao' ? 'Konkolaataa Fe’umsaa (Heavy Truck)' : 'Heavy Truck'}</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#6E6E73] uppercase tracking-wider">
                {t.fuel}
              </label>
              {isLockedFuel && (
                <span className="text-[10px] font-medium text-[#0071E3] bg-[#0071E3]/10 px-2 py-0.5 rounded-full">
                  {t.autoSelected}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isLockedFuel}
                onClick={() => setFuelPreference('Benzin')}
                className={`py-3 px-4 rounded-xl text-xs font-semibold border transition min-h-[44px] ${
                  fuelPreference === 'Benzin'
                    ? 'bg-[#0071E3] text-white border-[#0071E3]'
                    : 'bg-[#F5F5F7] text-[#1D1D1F] border-[#D2D2D7]'
                } ${isLockedFuel && fuelPreference !== 'Benzin' ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                Benzin (ቤንዚን)
              </button>

              <button
                type="button"
                disabled={isLockedFuel}
                onClick={() => setFuelPreference('Diesel')}
                className={`py-3 px-4 rounded-xl text-xs font-semibold border transition min-h-[44px] ${
                  fuelPreference === 'Diesel'
                    ? 'bg-[#0071E3] text-white border-[#0071E3]'
                    : 'bg-[#F5F5F7] text-[#1D1D1F] border-[#D2D2D7]'
                } ${isLockedFuel && fuelPreference !== 'Diesel' ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                Diesel (ዲዝል)
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#0071E3] hover:bg-[#0077ED] active:scale-97 text-white font-medium rounded-full shadow-sm transition text-sm min-h-[48px]"
            >
              {t.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
