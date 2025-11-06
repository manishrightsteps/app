import Navigation from '@/components/shared/navigation/Navigation';
import Footer from '@/components/shared/footer/Footer';

export default function MainLayout({ children }) {
  return (
    <>
      <Navigation />
      <main>{children}</main>
      <Footer />
    </>
  );
}