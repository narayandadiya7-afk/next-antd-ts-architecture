export default function NewsPage() {
  return (
    <div className='py-16'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-bold text-gray-900 mb-4'>
            Latest News & Insights
          </h1>
          <p className='text-lg text-gray-600'>
            Stay updated with the latest trends, insights, and news from
            FiveSplash
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-blue-600 font-semibold mb-2'>
                Industry News
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                The Future of Web Development: Trends to Watch in 2024
              </h2>
              <p className='text-gray-600 mb-4'>
                Explore the emerging technologies and methodologies shaping the
                future of web development.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>December 15, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-green-600 font-semibold mb-2'>
                Company Update
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                FiveSplash Launches New CMS Features
              </h2>
              <p className='text-gray-600 mb-4'>
                We've enhanced our content management system with powerful new
                capabilities.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>December 10, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-purple-600 font-semibold mb-2'>
                Case Study
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                How We Helped a Startup Scale to 1M Users
              </h2>
              <p className='text-gray-600 mb-4'>
                Learn about our successful collaboration with a growing tech
                startup.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>December 5, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-blue-600 font-semibold mb-2'>
                Technology
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                Optimizing Performance in Next.js Applications
              </h2>
              <p className='text-gray-600 mb-4'>
                Best practices for building fast, scalable Next.js applications.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>November 28, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-green-600 font-semibold mb-2'>
                Digital Marketing
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                SEO Strategies That Actually Work in 2024
              </h2>
              <p className='text-gray-600 mb-4'>
                Proven techniques to improve your search engine rankings.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>November 20, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='p-6'>
              <div className='text-sm text-purple-600 font-semibold mb-2'>
                Industry Insight
              </div>
              <h2 className='text-xl font-semibold text-gray-900 mb-3'>
                The Rise of AI in Web Development
              </h2>
              <p className='text-gray-600 mb-4'>
                How artificial intelligence is transforming the way we build
                websites.
              </p>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>November 15, 2024</span>
                <a
                  href='#'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>
        </div>

        <div className='text-center'>
          <h2 className='text-2xl font-semibold text-gray-900 mb-4'>
            Stay Updated
          </h2>
          <p className='text-gray-600 mb-6'>
            Subscribe to our newsletter for the latest news and insights.
          </p>
          <div className='max-w-md mx-auto flex'>
            <input
              type='email'
              placeholder='Enter your email'
              className='flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            <button className='bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition-colors'>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
