export default function CareersPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Careers at FiveSplash
          </h1>
          <p className="text-lg text-gray-600">
            Join our team and help build amazing digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Why Join FiveSplash?
            </h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Work on cutting-edge web technologies
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Collaborative and innovative environment
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Professional development opportunities
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Competitive salary and benefits
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Flexible work arrangements
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Current Openings
            </h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Senior Web Developer
                </h3>
                <p className="text-gray-600 mb-3">
                  Join our development team to build next-generation web applications.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Full-time • Remote</span>
                  <a
                    href="/contact"
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Apply Now →
                  </a>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  UI/UX Designer
                </h3>
                <p className="text-gray-600 mb-3">
                  Create beautiful and intuitive user experiences for our clients.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Full-time • On-site</span>
                  <a
                    href="/contact"
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Apply Now →
                  </a>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Digital Marketing Specialist
                </h3>
                <p className="text-gray-600 mb-3">
                  Help our clients grow their online presence and reach new audiences.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Full-time • Hybrid</span>
                  <a
                    href="/contact"
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Apply Now →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Don't See a Perfect Fit?
          </h2>
          <p className="text-gray-600 mb-6">
            We're always interested in meeting talented individuals. Send us your resume and let's talk.
          </p>
          <a
            href="/contact"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
}