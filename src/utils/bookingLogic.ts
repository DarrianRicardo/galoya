import { HIDEAWAY_HUTS } from '../data/galOyaData';

export interface ReservationInput {
  fullName: string;
  email: string;
  arrivalDate: string;
  departureDate: string;
  hutId: string;
  adults: number;
  children: number;
  hutsCount: number;
  specialNotes?: string;
}

export interface ReservationValidation {
  valid: boolean;
  errors: Partial<Record<keyof ReservationInput, string>>;
}

export interface ReservationQuote {
  nights: number;
  nightlyRateUsd: number;
  subtotalUsd: number;
  villageConservationFeeUsd: number;
  totalUsd: number;
}

const HUT_NIGHTLY_RATES = new Map(HIDEAWAY_HUTS.map(hut => [hut.id, hut.nightlyRateUsd]));

export function todayInSriLanka() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Colombo' }).format(new Date());
}

export const CONSERVATION_FEE_RATE = 0.05;

export function calculateNights(arrivalDate: string, departureDate: string): number {
  if (!arrivalDate || !departureDate) return 0;
  const start = new Date(`${arrivalDate}T00:00:00Z`).getTime();
  const end = new Date(`${departureDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function validateReservation(input: ReservationInput): ReservationValidation {
  const errors: Partial<Record<keyof ReservationInput, string>> = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address for booking confirmation.';
  }

  const nights = calculateNights(input.arrivalDate, input.departureDate);
  if (!input.arrivalDate || input.arrivalDate < todayInSriLanka()) {
    errors.arrivalDate = 'Select today or a future arrival date.';
  }
  if (nights <= 0) {
    errors.departureDate = 'Departure date must be at least one night after arrival.';
  }

  if (input.adults < 1 || input.adults > 8) {
    errors.adults = 'Adults must be between 1 and 8.';
  }

  if (input.children < 0 || input.children > 6) {
    errors.children = 'Children count must be between 0 and 6.';
  }

  if (input.hutsCount < 1 || input.hutsCount > 5) {
    errors.hutsCount = 'You can reserve between 1 and 5 paddy huts at a time.';
  }

  const hut = HIDEAWAY_HUTS.find(item => item.id === input.hutId);
  if (hut && input.adults + input.children > hut.maxGuests * input.hutsCount) {
    errors.hutsCount = `This hut sleeps ${hut.maxGuests}. Add another hut or choose a larger one.`;
  }
  if (!hut) {
    errors.hutId = 'Please select an available paddy hut.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateReservationQuote(input: ReservationInput): ReservationQuote {
  const nights = calculateNights(input.arrivalDate, input.departureDate);
  const nightlyRateUsd = HUT_NIGHTLY_RATES.get(input.hutId) ?? 0;
  const hutCount = Math.max(1, Math.min(5, input.hutsCount || 1));
  const subtotalUsd = nights * nightlyRateUsd * hutCount;
  const villageConservationFeeUsd = Math.round(subtotalUsd * CONSERVATION_FEE_RATE);
  return {
    nights,
    nightlyRateUsd,
    subtotalUsd,
    villageConservationFeeUsd,
    totalUsd: subtotalUsd + villageConservationFeeUsd,
  };
}

export function wrapIndex(nextIndex: number, length: number): number {
  if (length <= 0) return 0;
  return ((nextIndex % length) + length) % length;
}

export function formatBookingReference(fullName: string, arrivalDate: string): string {
  const cleanName = fullName.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3) || 'GAL';
  const cleanDate = arrivalDate.replace(/[^0-9]/g, '').slice(-4) || '0101';
  return `GOP-${cleanName}-${cleanDate}`;
}

export interface ContactInquiryInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function validateContactInquiry(input: ContactInquiryInput): {
  valid: boolean;
  errors: Partial<Record<keyof ContactInquiryInput, string>>;
} {
  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please share your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please include a short note (at least 10 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function resolveExperienceFilter(
  section?: string
): 'All' | 'Activities' | 'Excursions' | 'Nature' | 'Local Experiences' {
  if (section === 'activities') return 'Activities';
  if (section === 'excursions') return 'Excursions';
  if (section === 'nature') return 'Nature';
  if (section === 'local-experiences') return 'Local Experiences';
  return 'All';
}

