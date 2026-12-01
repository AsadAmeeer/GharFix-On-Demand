export const ROLES = {
  CUSTOMER: 'customer',
  WORKER: 'worker',
  ADMIN: 'admin',
  SUB_ADMIN: 'sub_admin',
};

export const ROLE_HOME_PATHS = {
  [ROLES.CUSTOMER]: '/customer/dashboard',
  [ROLES.WORKER]: '/worker/dashboard',
  [ROLES.ADMIN]: '/admin',
  [ROLES.SUB_ADMIN]: '/admin',
};

export const isAnyAdminRole = (role) =>
  role === ROLES.ADMIN || role === ROLES.SUB_ADMIN;

export const getRoleHomePath = (role) =>
  ROLE_HOME_PATHS[role] || '/customer/dashboard';
