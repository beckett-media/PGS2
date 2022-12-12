export const toTitleCase = (camelCaseName) => {
  const result = camelCaseName.replace(/([A-Z])/g, ' $1');
  return result.charAt(0).toUpperCase() + result.slice(1);
};

// This is for PricingGrid
export const findColumnsInRange = (colDefs, startCol, endCol) => {
  let startColIndex = colDefs.findIndex((cd) => cd.field === startCol);
  let endColIndex = colDefs.findIndex((cd) => cd.field === endCol);

  if (startColIndex === -1 || endColIndex === -1) {
    return [];
  }

  if (startColIndex > endColIndex) {
    const temp = startColIndex;
    startColIndex = endColIndex;
    endColIndex = temp;
  }

  const result = [];
  for (let i = startColIndex; i <= endColIndex; i++) {
    if (colDefs[i].hide === false) {
      result.push(colDefs[i].field);
    }
  }

  return result;
};
