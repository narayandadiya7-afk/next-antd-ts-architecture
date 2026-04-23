// Admin Routes Constants
export const AdminRoutes = {
  // Main sections
  DASHBOARD: "/admin/dashboard",
  CONTENT: "/admin/content",
  ENQUIRIES: "/admin/enquiries",
  CAREERS: "/admin/careers",
  MEDIA: "/admin/media",
  PROFILE: "/admin/profile",

  // Content sub-routes
  CONTENT_PAGES: "/admin/content/pages",

  // Careers sub-routes
  CAREERS_OPENINGS: "/admin/careers/openings",
  CAREERS_APPLICATIONS: "/admin/careers/applications",

  // Media sub-routes
  MEDIA_SERVICES: "/admin/media/services",
  MEDIA_BLOGS: "/admin/media/blogs",
  MEDIA_NEWS: "/admin/media/news",
  MEDIA_CASE_STUDIES: "/admin/media/case-studies",
  MEDIA_OFFERINGS: "/admin/media/offerings",
  MEDIA_SOLUTIONS: "/admin/media/solutions",
  MEDIA_INDUSTRIES: "/admin/media/industries",
  MEDIA_BENEFITS: "/admin/media/benefits",
  MEDIA_EVENTS: "/admin/media/events",
  MEDIA_TESTIMONIALS: "/admin/media/testimonials",
  MEDIA_ACHIEVEMENTS: "/admin/media/achievements",
    MEDIA_LOCATIONS: "/admin/media/locations",
  MEDIA_LEADERSHIPS: "/admin/media/leaderships",
} as const;

// Auth Routes Constants
export const AuthRoutes = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
} as const;

// Website Routes Constants
export const WebsiteRoutes = {
  HOME: "/home",
  ABOUT: "/about",
  SERVICES: "/services",
  BLOG: "/blog",
  CONTACT: "/contact",
  NEWS: "/news",
  CAREERS: "/careers",
} as const;

// Legacy Routes (for backward compatibility)
export const Routes = {
  DASHBOARD: AdminRoutes.DASHBOARD,
  CONTENT: AdminRoutes.CONTENT,
  MEDIA: AdminRoutes.MEDIA,
} as const;
