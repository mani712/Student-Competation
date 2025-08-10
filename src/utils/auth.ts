import Cookies from 'js-cookie';
import { AdminUser } from '../types/Student';

const ADMIN_COOKIE_KEY = 'admin_session';

export const saveAdminSession = (admin: AdminUser): void => {
  Cookies.set(ADMIN_COOKIE_KEY, JSON.stringify(admin), { expires: 1 }); // 1 day
};

export const getAdminSession = (): AdminUser | null => {
  const adminData = Cookies.get(ADMIN_COOKIE_KEY);
  if (adminData) {
    try {
      return JSON.parse(adminData);
    } catch (error) {
      console.error('Error parsing admin session:', error);
      clearAdminSession();
    }
  }
  return null;
};

export const clearAdminSession = (): void => {
  Cookies.remove(ADMIN_COOKIE_KEY);
};