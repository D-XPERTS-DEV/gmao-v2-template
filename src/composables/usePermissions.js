import { useAuthStore } from '@/store';
import permissions from '@/constants/permissions';

export function usePermission() {
  const authStore = useAuthStore();

  /**
   * Check if user has a specific permission
   */
  const hasPermission = (permission) => {
    if (!authStore.user?.permissions) return false;
    return authStore.user.permissions.includes(permission);
  };

  /**
   * Check if user has any of the given permissions
   */
  const hasAnyPermission = (permissionList = []) => {
    if (!authStore.user?.permissions) return false;
    return permissionList.some((perm) => hasPermission(perm));
  };

  /**
   * Check if user has a specific role (if you want to use roles)
   */
  const hasRole = (role) => {
    return authStore.user?.role_code === role;
  };

  /**
   * Check if user has one of the given roles
   */
  const hasAnyRole = (roleList = []) => {
    return roleList.includes(authStore.user?.role_code);
  };

  return {
    permissions,
    hasPermission,
    hasAnyPermission,
    hasRole,
    hasAnyRole,
  };
}
