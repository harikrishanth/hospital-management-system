import { useAuth } from "./useAuth.js";
import { hasAccess } from "../utils/permissions.js";

// Returns the current user's role plus a helper to check access against
// an allowed-roles list, e.g. `const { role, can } = useRole();`
export function useRole() {
  const { role } = useAuth();
  const can = (allowedRoles) => hasAccess(role, allowedRoles);
  return { role, can };
}
