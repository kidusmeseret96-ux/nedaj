export type GasStatus = 'unknown' | 'available' | 'empty';
export type CrowdLevel = 'unknown' | 'not_crowded' | 'medium' | 'very_crowded';

export interface GasStation {
  id: string;
  name: string;
  nameAmharic: string;
  nameOromo: string;
  area: string;
  areaAmharic: string;
  areaOromo: string;
  lat: number;
  lng: number;
  brand: string;
  
  benzinStatus: GasStatus;
  benzinYes: number;
  benzinNo: number;

  dieselStatus: GasStatus;
  dieselYes: number;
  dieselNo: number;

  crowdLevel: CrowdLevel;
  crowdVotes: {
    not_crowded: number;
    medium: number;
    very_crowded: number;
  };
  lastUpdated: string;
  verifiedByCount: number;
  fuelTypes: string[];
  address: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  password?: string;
  vehicleType: string;
  fuelPreference: 'Benzin' | 'Diesel';
  points: number;
  badge: string;
  reportsCount: number;
  subscriptionExpiry: number; // 30 days expiry attached to user
}

export interface CrowdReport {
  id: string;
  stationId: string;
  stationName: string;
  userName: string;
  reportType: 'yes' | 'no' | 'not_crowded' | 'medium' | 'very_crowded';
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
