import { AbstractControl, ValidationErrors } from '@angular/forms';

export function customEmailValidator(control: AbstractControl): ValidationErrors | null {
  const email: string = control.value;
  if (!email) return null;

  // Basic email format validation
  const emailRegex = /^[^\s@#]+@[^\s@#]+\.[^\s@#]+$/;
  if (!emailRegex.test(email)) {
    return { InvalidEmailFormat: true };
  }

  const [localPart] = email.split('@');

  // Check if local part is all numbers
  if (/^\d+$/.test(localPart)) {
    return { NumericOnlyLocalPart: true };
  }

  // Check if email contains '#' anywhere
  if (email.includes('#')) {
    return { ContainsHashCharacter: true };
  }

  return null;
}
