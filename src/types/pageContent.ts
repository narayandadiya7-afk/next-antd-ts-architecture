// Types for the new section-based content structure

export interface ContentItem {
  title: string;
  description: string;
  image?: string;
  link?: string;
}

export interface PageSection {
  id: string;
  title: string;
  description: string;
  shortDescription?: string;
  backgroundImage?: string;
  mainImage?: string;
  position: number;
  contents: ContentItem[];
  type?: "hero" | "about" | "services" | "contact" | "custom";
}

export interface PageContentStructure {
  id: string;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  status: "published" | "draft";
  content: {
    sections: PageSection[];
  };
  created_at?: string;
  updated_at?: string;
}

// Default section templates
export const DEFAULT_SECTION_TEMPLATES: Omit<PageSection, "id" | "position">[] =
  [
    {
      title: "Hero Section",
      description: "Main hero section with call-to-action",
      shortDescription: "Eye-catching hero section",
      contents: [
        {
          title: "Call to Action",
          description: "Primary action button",
          link: "/contact",
        },
      ],
      type: "hero",
    },
    {
      title: "About Section",
      description: "Information about your company or services",
      shortDescription: "Company information",
      contents: [
        {
          title: "Our Story",
          description: "Tell your company story here",
        },
      ],
      type: "about",
    },
    {
      title: "Services Section",
      description: "Showcase your services or products",
      shortDescription: "Services showcase",
      contents: [
        {
          title: "Service 1",
          description: "Description of your first service",
        },
        {
          title: "Service 2",
          description: "Description of your second service",
        },
      ],
      type: "services",
    },
    {
      title: "Contact Section",
      description: "Contact information and call-to-action",
      shortDescription: "Get in touch",
      contents: [
        {
          title: "Contact Us",
          description: "Get in touch with our team",
          link: "/contact",
        },
      ],
      type: "contact",
    },
    {
      title: "Custom Section",
      description: "Customizable section for any content",
      shortDescription: "Custom content area",
      contents: [
        {
          title: "Custom Content",
          description: "Add your custom content here",
        },
      ],
      type: "custom",
    },
  ];

// Utility functions
export const generateSectionId = (): string => {
  return `section_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const createNewSection = (
  template: Omit<PageSection, "id" | "position">,
  position: number
): PageSection => {
  return {
    ...template,
    id: generateSectionId(),
    position,
  };
};

export const reorderSections = (sections: PageSection[]): PageSection[] => {
  return sections
    .sort((a, b) => a.position - b.position)
    .map((section, index) => ({
      ...section,
      position: index + 1,
    }));
};
