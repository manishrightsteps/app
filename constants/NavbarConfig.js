import { BookOpen, Library, Star, CreditCard, Info, Home } from 'lucide-react';

export const navItems = [
  { name: 'Home', href: '/', active: true, icon: Home },
  { name: 'Curriculum', href: '/#courses', active: true, icon: BookOpen },
  { name: 'Subject', href: '/#subjects', active: true, icon: Library },
  { name: 'Features', href: '/#features', active: true, icon: Star },
  { name: 'Pricing', href: '/#pricing', active: true, icon: CreditCard },
  { name: 'About', href: '/#about', active: true, icon: Info }
];

export const authConfig = {
  loginPath: '/login',
  registerPath: '/register',
  dashboardPath: '/dashboard',
  profileSelectionPath: '/profile-selection'
};