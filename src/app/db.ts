import Dexie, { Table } from 'dexie';

export interface WeatherData {
  id?: number;
  date: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  suggestion: string;
  timestamp: number;
}

export interface CropPrice {
  id?: number;
  crop: string;
  price: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  region: string;
  priceHistory: number[];
  bestTimeToSell?: boolean;
  timestamp: number;
}

export interface DiseaseRecord {
  id?: number;
  imageSrc: string;
  diseaseName: string;
  confidence: number;
  treatment: string[];
  preventiveMeasures: string[];
  timestamp: number;
}

export interface Alert {
  id?: number;
  type: 'pest' | 'weather' | 'community';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  location: string;
  timestamp: number;
  read: boolean;
}

export interface CropTimeline {
  id?: number;
  cropName: string;
  stage: string;
  progress: number;
  startDate: string;
  expectedHarvestDate: string;
  photos: string[];
  notes: string[];
}

export interface JournalEntry {
  id?: number;
  date: string;
  title: string;
  content: string;
  photos: string[];
  voiceNotes: string[];
  timestamp: number;
}

export interface FarmerProfile {
  id?: number;
  name: string;
  soilType: string;
  farmSize: number;
  crops: string[];
  location: string;
  preferences: any;
}

export class FarmingDB extends Dexie {
  weather!: Table<WeatherData>;
  cropPrices!: Table<CropPrice>;
  diseases!: Table<DiseaseRecord>;
  alerts!: Table<Alert>;
  cropTimeline!: Table<CropTimeline>;
  journal!: Table<JournalEntry>;
  profile!: Table<FarmerProfile>;

  constructor() {
    super('FarmingAssistantDB');
    this.version(1).stores({
      weather: '++id, date, timestamp',
      cropPrices: '++id, crop, timestamp',
      diseases: '++id, timestamp',
      alerts: '++id, type, severity, timestamp',
      cropTimeline: '++id, cropName',
      journal: '++id, date, timestamp',
      profile: '++id, name'
    });

    // Ensure older local databases are upgraded with all indexes required by current queries.
    this.version(2).stores({
      weather: '++id, date, timestamp',
      cropPrices: '++id, crop, timestamp',
      diseases: '++id, timestamp',
      alerts: '++id, type, severity, timestamp, read',
      cropTimeline: '++id, cropName',
      journal: '++id, date, timestamp',
      profile: '++id, name'
    });
  }
}

export const db = new FarmingDB();
