export const toTitleCase = (camelCaseName) => {
  const result = camelCaseName.replace(/([A-Z])/g, ' $1');
  return result.charAt(0).toUpperCase() + result.slice(1);
};
