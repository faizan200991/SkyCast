export const normalizeCitySearch = (city, loading) => {
  if (loading) return "";
  return city.trim();
};
