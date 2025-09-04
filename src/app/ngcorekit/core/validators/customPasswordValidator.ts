import { AbstractControl, ValidationErrors } from "@angular/forms";

export function customPasswordValidator(userName: string) {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.value;
    if (!password) return null;

    const errors: ValidationErrors = {};

    if (!/[A-Z]/.test(password)) {
      errors["missingUppercase"] = true;
    }

    if (!/[a-z]/.test(password)) {
      errors["missingLowercase"] = true;
    }

    if (!/[0-9]/.test(password)) {
      errors["missingNumber"] = true;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors["missingSpecialChar"] = true;
    }

    if (userName && password.toLowerCase().includes(userName.toLowerCase())) {
      errors["containsUserName"] = true;
    }

    return Object.keys(errors).length ? errors : null;
  };
}