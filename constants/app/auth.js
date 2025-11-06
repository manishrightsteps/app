export const AUTH_ROUTES = {
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  profileSelection: '/profile-selection',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password'
};

export const AUTH_CONFIG = {
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  redirectAfterLogin: '/dashboard',
  redirectAfterLogout: '/',
  enableRememberMe: true
};