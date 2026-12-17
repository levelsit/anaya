import http from "@/lib/http";
import ProgramCategory from "@/models/program-category-model";

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export const staticNavbarConfig: NavItem[] = [
  {
    label: "How It Works",
    href: "/how-it-works",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Occupational Therapy",
        href: "/services/occupational-therapy",
      },
      {
        label: "Speech Pathology",
        href: "/services/speech-pathology",
      },
      {
        label: "Behaviour Support",
        href: "/services/behaviour-support",
      },
      {
        label: "Psychology",
        href: "/services/psychology",
      },
      {
        label: "Physiotherapy",
        href: "/services/physiotherapy",
      },
      {
        label: "Exercise Physiology",
        href: "/services/exercise-physiology",
      },

      // {
      //   label: "Dietetics",
      //   href: "/services/dietetics",
      // },

      {
        label: "Key Worker",
        href: "/services/key-worker",
      },
      {
        label: "Allied Health Assistants",
        href: "/services/allied-health-assistants",
      },
      {
        label: "Telehealth",
        href: "/services/telehealth",
      },

      // NEW
      {
        label: "Professional Development",
        href: "/services/professional-development",
      },
    ],
  },


  {
    label: "Programs",
    href: "/programs",
    children: [],
  },


  {
    label: "Careers",
    href: "/careers",
  },

  {
    label: "Blogs",
    href: "/blogs",
  },

  {
    label: "Contact Us",
    href: "/contact-us",
  },

];

const fetchData = async <T>(endpoint: string): Promise<T[]> => {
  try {
    const response = await http.get<{
      data: T[];
      success: boolean;
    }>(endpoint);

    return response.data.data || [];
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    return [];
  }
};

export const fetchProgramCategories = async () => {
  const categories =
    await fetchData<ProgramCategory>("/program-categories/all");

  return categories.filter((cat) => cat.status === 1);
};

const updateNavItemChildren = (
  config: NavItem[],
  label: string,
  items: Array<{
    name: string;
    slug: string;
  }>,
  hrefPrefix: string
): NavItem[] =>
  config.map((item) =>
    item.label === label
      ? {
          ...item,
          children: items.map(({ name, slug }) => ({
            label: name,
            href: `${hrefPrefix}/${slug}`,
          })),
        }
      : item
  );

export const mergeProgramCategoriesIntoConfig = (
  config: NavItem[],
  categories: ProgramCategory[]
): NavItem[] =>
  updateNavItemChildren(
    config,
    "Programs",
    categories,
    "/program-categories"
  );

export const buildNavbarConfig = async (): Promise<NavItem[]> => {
  const categories = await fetchProgramCategories();

  const config = mergeProgramCategoriesIntoConfig(
    staticNavbarConfig,
    categories
  );

  // Hide Programs if there are no programs
  // return config.filter(
  //   (item) =>
  //     item.label !== "Programs" ||
  //     (item.children?.length ?? 0) > 0
  // );

  // Show Programs even if there are no programs
  return config;
};
