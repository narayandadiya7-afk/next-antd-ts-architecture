import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication - FiveSplash CMS",
  description: "Sign in to FiveSplash Content Management System",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className='min-h-screen'>{children}</div>;
}
