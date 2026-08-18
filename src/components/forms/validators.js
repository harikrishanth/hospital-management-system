// Small composable field validators used with FormField / manual form state.

export const required = (message = "This field is required") => (value) =>
  value === undefined || value === null || String(value).trim() === "" ? message : undefined;

export const email = (message = "Enter a valid email address") => (value) =>
  value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? message : undefined;

export const minLength = (min, message) => (value) =>
  value && String(value).length < min ? message || `Must be at least ${min} characters` : undefined;

export const pattern = (regex, message = "Invalid format") => (value) =>
  value && !regex.test(value) ? message : undefined;

export const phone = (message = "Enter a valid phone number") => pattern(/^[0-9+()\-\s]{7,}$/, message);

// Runs `rules[field]` (array of validators) against `values[field]`.
// Returns an { field: message } map of the first failure per field.
export function validate(values, rules) {
  const errors = {};
  for (const field of Object.keys(rules)) {
    for (const rule of rules[field]) {
      const result = rule(values[field]);
      if (result) {
        errors[field] = result;
        break;
      }
    }
  }
  return errors;
}
