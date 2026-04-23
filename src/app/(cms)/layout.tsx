import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FiveSplash CMS',
  description: 'Content Management System for FiveSplash',
};

export default function CMSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
