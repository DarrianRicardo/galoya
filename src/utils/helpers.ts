export function wrapIndex(nextIndex: number, length: number): number {
  if (length <= 0) return 0;
  return ((nextIndex % length) + length) % length;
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
): 'All' | 'Adventures' | 'Village Experiences' | 'Relax & Unwind' {
  if (section === 'adventures') return 'Adventures';
  if (section === 'village-experiences') return 'Village Experiences';
  if (section === 'relax-unwind') return 'Relax & Unwind';
  return 'All';
}

