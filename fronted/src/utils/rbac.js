export const ROLES = {
  CUSTOMER: 'customer',
  WORKER: 'worker',
  ADMIN: 'admin',
};

export const ROLE_HOME_PATHS = {
  [ROLES.CUSTOMER]: '/customer/dashboard',
  [ROLES.WORKER]: '/worker/dashboard',
  [ROLES.ADMIN]: '/admin',
};

export const getRoleHomePath = (role) =>
  ROLE_HOME_PATHS[role] || '/customer/dashboard';
