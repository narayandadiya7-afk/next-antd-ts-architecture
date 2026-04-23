export default function WebsiteHomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className='bg-gradient-to-r from-blue-600 to-purple-600 text-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24'>
          <div className='text-center'>
            <h1 className='text-4xl md:text-6xl font-bold mb-6'>
              Welcome to FiveSplash
            </h1>
            <p className='text-xl md:text-2xl mb-8 text-blue-100'>
              Your premier destination for innovative web solutions
            </p>
            <div className='space-x-4'>
              <a
                href='/services'
                className='bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Our Services
              </a>
              <a
                href='/contact'
                className='border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors'
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-900 mb-4'>
              Why Choose FiveSplash?
            </h2>
            <p className='text-lg text-gray-600'>
              We deliver exceptional results with cutting-edge technology
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center'>
              <div className='w-16 h-16 bg-blue-600 rounded-lg mx-auto mb-4 flex items-center justify-center'>
                <span className='text-white text-2xl'>⚡</span>
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Fast Performance
              </h3>
              <p className='text-gray-600'>
                Lightning-fast websites that provide excellent user experience
              </p>
            </div>

            <div className='text-center'>
              <div className='w-16 h-16 bg-green-600 rounded-lg mx-auto mb-4 flex items-center justify-center'>
                <span className='text-white text-2xl'>🎨</span>
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Modern Design
              </h3>
              <p className='text-gray-600'>
                Beautiful, responsive designs that work on all devices
              </p>
            </div>

            <div className='text-center'>
              <div className='w-16 h-16 bg-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center'>
                <span className='text-white text-2xl'>🔧</span>
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Easy Management
              </h3>
              <p className='text-gray-600'>
                Powerful CMS that makes content management simple and intuitive
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl font-bold text-gray-900 mb-4'>
            Ready to Get Started?
          </h2>
          <p className='text-lg text-gray-600 mb-8'>
            Let's build something amazing together
          </p>
          <a
            href='/contact'
            className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors'
          >
            Contact Us Today
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-900 mb-4'>
              Our Services
            </h2>
            <p className='text-lg text-gray-600'>
              Comprehensive solutions for your business needs
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Web Development
              </h3>
              <p className='text-gray-600'>
                Custom websites and web applications built with modern
                technologies.
              </p>
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Content Management
              </h3>
              <p className='text-gray-600'>
                Easy-to-use CMS for managing your website content effectively.
              </p>
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Digital Marketing
              </h3>
              <p className='text-gray-600'>
                Grow your online presence with our marketing strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-900 mb-4'>
              Join Our Team
            </h2>
            <p className='text-lg text-gray-600'>
              Explore exciting career opportunities with FiveSplash
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <div className='bg-gray-50 p-6 rounded-lg'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Current Openings
              </h3>
              <p className='text-gray-600 mb-4'>
                We're always looking for talented individuals to join our team.
              </p>
              <a
                href='/careers'
                className='text-blue-600 hover:text-blue-800 font-semibold'
              >
                View Open Positions →
              </a>
            </div>
            <div className='bg-gray-50 p-6 rounded-lg'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                Why Work With Us?
              </h3>
              <ul className='text-gray-600 space-y-2'>
                <li>• Innovative projects</li>
                <li>• Collaborative environment</li>
                <li>• Professional development</li>
                <li>• Competitive benefits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className='py-16 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-900 mb-4'>
              Latest News
            </h2>
            <p className='text-lg text-gray-600'>
              Stay updated with our latest insights and industry news
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                New CMS Features
              </h3>
              <p className='text-gray-600 text-sm mb-4'>
                We've added powerful new features to our content management
                system.
              </p>
              <a
                href='/news'
                className='text-blue-600 hover:text-blue-800 text-sm font-semibold'
              >
                Read More →
              </a>
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                Industry Trends
              </h3>
              <p className='text-gray-600 text-sm mb-4'>
                Exploring the latest trends in web development and digital
                marketing.
              </p>
              <a
                href='/news'
                className='text-blue-600 hover:text-blue-800 text-sm font-semibold'
              >
                Read More →
              </a>
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm'>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                Case Studies
              </h3>
              <p className='text-gray-600 text-sm mb-4'>
                See how we've helped businesses achieve their goals.
              </p>
              <a
                href='/news'
                className='text-blue-600 hover:text-blue-800 text-sm font-semibold'
              >
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
