export type RegistrationType = 'citizen' | 'institution';

export type TransportMethod =
  | 'bicycle'
  | 'motorcycle'
  | 'car'
  | 'small_truck'
  | 'large_truck'
  | 'none';

export type ServiceType = 'individual' | 'contract';

export type MaterialType =
  | 'plastic'
  | 'paper'
  | 'glass'
  | 'metals'
  | 'electronics'
  | 'other';

export interface LocationData {
  mode: 'gps' | 'manual';
  wilaya: string;
  commune: string;
  neighborhood: string;
  latitude?: number;
  longitude?: number;
  gpsAddressNote?: string;
}

export interface Step1RegistrationData {
  firstName: string;
  lastName: string;
  phone: string;
  type: RegistrationType;
}

export interface CitizenRegistration extends Step1RegistrationData {
  type: 'citizen';
  location: LocationData;
  transport: TransportMethod;
  registeredAt: string;
}

export interface InstitutionRegistration extends Step1RegistrationData {
  type: 'institution';
  institutionName: string;
  activityField: string;
  commercialRegister?: string;
  location: LocationData;
  serviceType: ServiceType;
  registeredAt: string;
}

export type RegisteredAccount = CitizenRegistration | InstitutionRegistration;

export interface MaterialReturnRecord {
  id: string;
  photoDataUrl: string;
  primaryMaterial: MaterialType;
  isMixed: boolean;
  mixedMaterials: MaterialType[];
  customMixedMaterials: string[];
  createdAt: string;
  submittedBy?: string;
  submittedRole?: RegistrationType;
  estimatedPoints: number;
}

export interface GuidelinePost {
  id: string;
  title: string;
  shortDesc: string;
  badge: string;
  accentColor: string;
  iconName: 'Minimize2' | 'Layers' | 'Sprout' | 'AlertTriangle';
  tips: string[];
  doList: string[];
  dontList: string[];
}

export interface MotivationalPost {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  highlightMetric: string;
  accentGradient: string;
  illustrationType: 'income' | 'ideas' | 'stories' | 'calculator';
  summary: string;
  details: string[];
  exampleItems?: { label: string; value: string }[];
}

export interface ProjectBranding {
  name: string;
  tagline: string;
}
