import { ROUTES } from "@/utils/routes";

interface NavLink {
  name: string;
  href: string;
}

const formatName = (key: string) => key.charAt(0) + key.slice(1).toLowerCase();

export const useNavLinks = (): NavLink[] => {
  return Object.entries(ROUTES)
    .filter(([key]) => key !== "NOT_FOUND")
    .map(([key, path]) => ({
      name: formatName(key),
      href: path,
    }));
};
