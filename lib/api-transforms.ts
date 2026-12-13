/**
 * Converts API response shapes to the internal frontend types used throughout the app.
 */
import type { Flight, TransportTrip, InsurancePlan } from './types';
import type { ApiFlight, ApiTransportTrip, ApiInsurancePlan } from './api';
import { toPersianNum } from './utils';

function parseDisplayTime(value: string): string {
  if (!value) return '—';
  // Already HH:mm or HH:mm:ss
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(value.trim())) {
    return toPersianNum(value.trim().slice(0, 5));
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    return toPersianNum(value);
  }
  return d.toLocaleTimeString('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function apiFightToFlight(f: ApiFlight): Flight {
  return {
    _id: f._id,
    airline: f.airline,
    logo: f.logo || '✈️',
    flightNumber: f.flight_number,
    origin: f.origin,
    destination: f.destination,
    departureTime: parseDisplayTime(f.departure_time),
    arrivalTime: parseDisplayTime(f.arrival_time),
    duration: f.duration,
    price: typeof f.price === 'number' ? f.price : parseFloat(f.price),
    availableSeats: f.available_seats,
    stops: f.stops ?? 0,
    class: (f.flight_class as Flight['class']) ?? 'economy',
    features: f.features ?? [],
    providerName: f.provider_name,
    providerSlug: f.provider_slug,
    bookingUrl: f.booking_url,
  };
}

export function apiTripToTransportTrip(t: ApiTransportTrip): TransportTrip {
  return {
    _id: t._id,
    company: t.company,
    logo: t.logo || (t.transport_type === 'bus' ? '🚌' : '🚆'),
    tripNumber: t.trip_number,
    origin: t.origin,
    destination: t.destination,
    departureTime: parseDisplayTime(t.departure_time),
    arrivalTime: parseDisplayTime(t.arrival_time),
    duration: t.duration,
    price: typeof t.price === 'number' ? t.price : parseFloat(t.price),
    availableSeats: t.available_seats,
    features: t.features ?? [],
    providerName: t.provider_name,
    providerSlug: t.provider_slug,
    bookingUrl: t.booking_url,
  };
}

export function apiInsurancePlanToPlan(p: ApiInsurancePlan): InsurancePlan {
  return {
    _id: String(p._id),
    title: p.title,
    price: typeof p.price === 'number' ? p.price : parseFloat(p.price),
    coverage: p.coverage,
    popular: p.popular ?? false,
    features: p.features ?? [],
  };
}
