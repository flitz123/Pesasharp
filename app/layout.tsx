import '@/styles/global.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PesaSharp — Kenyan Financial Literacy, Simulators & Smart Money Tools',
  description:
    'Master your finances in Kenya. Free 50/30/20 budget planner, debt payoff calculator, savings goal tracker, investment simulators, video lessons, and digital eBooks.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 flex flex-col min-h-screen antialiased">
        <Header />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
