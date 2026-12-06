import React from 'react';
import { GasStation, CrowdLevel } from '../types';
import confetti from 'canvas-confetti';
import { X } from 'lucide-react';

interface StationModalProps {
  station: GasStation;
  isOpen: boolean;
  onClose: () => void;
  onVoteBenzin: (stationId: string, hasBenzin: boolean) => void;
  onVoteDiesel: (stationId: string, hasDiesel: boolean) => void;
  onVoteCrowd: (stationId: string, level: CrowdLevel) => void;
  lang: 'am' | 'ao' | 'en';
}

export const StationModal: React.FC<StationModalProps> = ({
  station,
  isOpen,
  onClose,
  onVoteBenzin,
  onVoteDiesel,
  onVoteCrowd,
  lang,
}) => {
  if (!isOpen) return null;

  const handleBenzin = (hasBenzin: boolean) => {
    onVoteBenzin(station.id, hasBenzin);
    if (hasBenzin) {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
    }
  };

  const handleDiesel = (hasDiesel: boolean) => {
    onVoteDiesel(station.id, hasDiesel);
    if (hasDiesel) {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
    }
  };

  const handleCrowd = (level: CrowdLevel) => {
    onVoteCrowd(station.id, level);
    confetti({ particleCount: 30, spread: 40, origin: { y: 0.6 } });
    onClose();
  };

  const t = {
    benzinYes: lang === 'am' ? 'ቤንዚን አለ' : lang === 'ao' ? 'Beenzini Jira' : 'Has Benzin',
    benzinNo: lang === 'am' ? 'ቤንዚን የለም' : lang === 'ao' ? 'Beenzini Hin Jiru' : 'No Benzin',
    dieselYes: lang === 'am' ? 'ዲዝል አለ' : lang === 'ao' ? 'Diizilii Jira' : 'Has Diesel',
    dieselNo: lang === 'am' ? 'ዲዝል የለም' : lang === 'ao' ? 'Diizilii Hin Jiru' : 'No Diesel',
    queue: lang === 'am' ? 'የሰልፍ መጠን (Queue)' : lang === 'ao' ? 'Sadarkaa Hiriiraa' : 'Queue Status',
    free: lang === 'am' ? 'ባዶ (ቀላል)' : lang === 'ao' ? 'Duwwaa (Bilisa)' : 'Not Crowded',
    med: lang === 'am' ? 'መካከለኛ' : lang === 'ao' ? 'Giddu-galeessa' : 'Medium',
    busy: lang === 'am' ? 'የጨናነቀ' : lang === 'ao' ? 'Baay’ee Cufaa' : 'Very Crowded',
    close: lang === 'am' ? 'ዝጋ' : lang === 'ao' ? 'Cufi' : 'Close',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn">
      <div className="bg-[#FFFFFF] rounded-t-3xl sm:rounded-3xl max-w-md w-full shadow-2xl border border-[rgba(0,0,0,0.08)] overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 relative border-b border-[rgba(0,0,0,0.06)] bg-[#F5F5F7] flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#E8E8ED] hover:bg-[#D2D2D7] active:scale-95 text-[#1D1D1F] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-[11px] font-semibold text-[#6E6E73] uppercase tracking-wider">
            {station.brand} • {lang === 'am' ? station.areaAmharic : lang === 'ao' ? station.areaOromo : station.area}
          </span>
          <h2 className="text-lg font-bold text-[#1D1D1F] mt-0.5 tracking-tight">
            {lang === 'am' ? station.nameAmharic : lang === 'ao' ? station.nameOromo : station.name}
          </h2>
          <p className="text-xs text-[#6E6E73] mt-0.5">{station.address}</p>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          
          {/* Benzin Voting */}
          <div className="bg-[#F5F5F7] p-4 rounded-2xl border border-[rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
                ⛽ Benzin (ቤንዚን / Beenzinii)
              </span>
              <span className="text-[10px] text-[#6E6E73] tabular-nums">
                {station.benzinStatus === 'available' ? '🟢 Available' : station.benzinStatus === 'empty' ? '🔴 Out' : 'Unconfirmed'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleBenzin(true)}
                className="py-3 px-4 bg-[#0071E3] hover:bg-[#0077ED] active:scale-95 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition min-h-[46px]"
              >
                <span>🟢</span>
                <span>{t.benzinYes}</span>
              </button>

              <button
                onClick={() => handleBenzin(false)}
                className="py-3 px-4 bg-[#E8E8ED] hover:bg-[#D2D2D7] active:scale-95 text-[#1D1D1F] font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition min-h-[46px]"
              >
                <span>🔴</span>
                <span>{t.benzinNo}</span>
              </button>
            </div>
          </div>

          {/* Diesel Voting */}
          <div className="bg-[#F5F5F7] p-4 rounded-2xl border border-[rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
                ⛽ Diesel (ዲዝል / Diizilii)
              </span>
              <span className="text-[10px] text-[#6E6E73] tabular-nums">
                {station.dieselStatus === 'available' ? '🟢 Available' : station.dieselStatus === 'empty' ? '🔴 Out' : 'Unconfirmed'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleDiesel(true)}
                className="py-3 px-4 bg-[#0071E3] hover:bg-[#0077ED] active:scale-95 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition min-h-[46px]"
              >
                <span>🟢</span>
                <span>{t.dieselYes}</span>
              </button>

              <button
                onClick={() => handleDiesel(false)}
                className="py-3 px-4 bg-[#E8E8ED] hover:bg-[#D2D2D7] active:scale-95 text-[#1D1D1F] font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition min-h-[46px]"
              >
                <span>🔴</span>
                <span>{t.dieselNo}</span>
              </button>
            </div>
          </div>

          {/* Crowd Level */}
          <div className="border-t border-[rgba(0,0,0,0.06)] pt-3">
            <h3 className="text-xs font-semibold text-[#6E6E73] uppercase tracking-wider mb-2.5">
              {t.queue}
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleCrowd('not_crowded')}
                className="py-3 px-2 bg-[#F5F5F7] hover:bg-[#E8E8ED] active:scale-95 text-[#1D1D1F] font-semibold rounded-xl text-xs transition text-center min-h-[46px] flex items-center justify-center"
              >
                {t.free}
              </button>

              <button
                onClick={() => handleCrowd('medium')}
                className="py-3 px-2 bg-[#F5F5F7] hover:bg-[#E8E8ED] active:scale-95 text-[#1D1D1F] font-semibold rounded-xl text-xs transition text-center min-h-[46px] flex items-center justify-center"
              >
                {t.med}
              </button>

              <button
                onClick={() => handleCrowd('very_crowded')}
                className="py-3 px-2 bg-[#F5F5F7] hover:bg-[#E8E8ED] active:scale-95 text-[#1D1D1F] font-semibold rounded-xl text-xs transition text-center min-h-[46px] flex items-center justify-center"
              >
                {t.busy}
              </button>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 bg-[#E8E8ED] hover:bg-[#D2D2D7] active:scale-97 text-[#1D1D1F] font-semibold rounded-2xl text-sm transition mt-2 min-h-[48px]"
          >
            {t.close}
          </button>

        </div>
      </div>
    </div>
  );
};
