import { ReactNode } from 'react';
import Header from '../../home/components/Header';
import Footer from '../../home/components/Footer';

interface CaseStudyLayoutProps {
  children: ReactNode;
}

export default function CaseStudyLayout({ children }: CaseStudyLayoutProps) {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      {children}
      <Footer />
    </div>
  );
}