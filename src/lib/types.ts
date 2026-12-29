export type TripType = 'roundtrip' | 'oneway' | 'multi';
export type FlightClass = 'economy' | 'business' | 'first';

export interface SearchData {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  flightClass: FlightClass;
}

export interface City {
  code: string;
  name: string;
  airport?: string;
  province?: string;
  isPopular?: boolean;
}

export interface Flight {
  _id: number;
  airline: string;
  logo: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  availableSeats: number;
  stops: number;
  class: FlightClass;
  features: string[];
  providerName?: string;
  providerSlug?: 'alibaba' | 'mrbilit' | 'jabama' | 'snapptrip' | 'flytoday';
  bookingUrl?: string;
}

export interface TransportTrip {
  _id: number;
  company: string;
  logo: string;
  tripNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  availableSeats: number;
  features: string[];
  providerName?: string;
  providerSlug?: 'alibaba' | 'mrbilit' | 'jabama' | 'snapptrip' | 'flytoday';
  bookingUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Destination {
  title: string;
  subtitle: string;
  image: string;
  destinationCode: string;
}

export interface PopularFlight {
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  price: string;
  image: string;
}

export type UserRole = 0 | 1 | 2;

export const USER_ROLES = {
  SUPER_ADMIN: 0 as UserRole,
  ADMIN: 1 as UserRole,
  USER: 2 as UserRole,
} as const;

export interface UserSession {
  id?: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  role: UserRole;
  loggedInAt: string;
}

export interface InsurancePlan {
  _id: string;
  title: string;
  price: number;
  coverage: string;
  popular?: boolean;
  features: string[];
}
