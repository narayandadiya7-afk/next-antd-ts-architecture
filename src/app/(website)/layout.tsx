import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FiveSplash - Your Website",
  description: "Welcome to FiveSplash website",
};

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-screen bg-white'>
      {/* Website Header */}
      <header className='bg-white shadow-sm'>
        <nav className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between h-16'>
            <div className='flex items-center'>
              <h1 className='text-2xl font-bold text-gray-900'>FiveSplash</h1>
            </div>
            <div className='flex items-center space-x-8'>
              <a
                href='/home'
                className='text-gray-900 hover:text-gray-700'
              >
                Home
              </a>
              <a
                href='/about'
                className='text-gray-900 hover:text-gray-700'
              >
                About
              </a>
              <a
                href='/services'
                className='text-gray-900 hover:text-gray-700'
              >
                Services
              </a>
              <a
                href='/careers'
                className='text-gray-900 hover:text-gray-700'
              >
                Careers
              </a>
              <a
                href='/blog'
                className='text-gray-900 hover:text-gray-700'
              >
                Blog
              </a>
              <a
                href='/news'
                className='text-gray-900 hover:text-gray-700'
              >
                News
              </a>
              <a
                href='/contact'
                className='text-gray-900 hover:text-gray-700'
              >
                Contact
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main>{children}</main>

      {/* Website Footer */}
      <footer className='bg-gray-900 text-white'>
        <div className='max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
            <div>
              <h3 className='text-lg font-semibold mb-4'>FiveSplash</h3>
              <p className='text-gray-400'>
                Your trusted partner for web solutions.
              </p>
            </div>
            <div>
              <h4 className='text-sm font-semibold mb-4'>Company</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>
                  <a href='/about'>About</a>
                </li>
                <li>
                  <a href='/services'>Services</a>
                </li>
                <li>
                  <a href='/careers'>Careers</a>
                </li>
                <li>
                  <a href='/contact'>Contact</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='text-sm font-semibold mb-4'>Resources</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>
                  <a href='/blog'>Blog</a>
                </li>
                <li>
                  <a href='/news'>News</a>
                </li>
                <li>
                  <a href='/support'>Support</a>
                </li>
                <li>
                  <a href='/privacy'>Privacy</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='text-sm font-semibold mb-4'>Connect</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>
                  <a href='#'>Twitter</a>
                </li>
                <li>
                  <a href='#'>LinkedIn</a>
                </li>
                <li>
                  <a href='#'>Facebook</a>
                </li>
              </ul>
            </div>
          </div>
          <div className='mt-8 pt-8 border-t border-gray-800 text-center text-gray-400'>
            <p>&copy; 2024 FiveSplash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
