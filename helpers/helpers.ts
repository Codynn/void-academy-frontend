export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const calcPagination = (currentPage: number, ITEMS_PER_PAGE = 6) => {
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  return { startIndex, endIndex };
};

export const parseRequirements = (
  value: string | string[] | undefined,
): string[] => {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => v.trim()).filter(Boolean);

  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
};
