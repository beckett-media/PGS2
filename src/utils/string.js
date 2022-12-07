export const toTitleCase = (camelCaseName) => {
  const result = camelCaseName.replace(/([A-Z])/g, ' $1');
  return result.charAt(0).toUpperCase() + result.slice(1);
};

/**
 * Call a func with debounced limit
 * @param {Function} func
 * @param {number} waitFor
 * @returns Function
 */
export const debounce = (func, waitFor) => {
  let timeout;

  return (...args) =>
    new Promise((resolve) => {
      if (timeout) {
        clearTimeout(timeout);
      }

      timeout = setTimeout(() => resolve(func(...args)), waitFor);
    });
};
