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

export const updateUnSavedChangesState = (draft, { itemId, colField, changedValue, rowIndex, player, setYear }) => {
  if (!draft[itemId]) {
    draft[itemId] = {};
  }

  if (colField === 'percentage') {
    draft[itemId][colField] = {
      changedValue,
      player: draft?.[itemId]?.['playerName']?.changedValue || player,
      setYear: draft?.[itemId]?.['setYear']?.changedValue || setYear,
      row: rowIndex,
    };
  } else {
    draft[itemId][colField] = changedValue;
  }
};

// Format number to two decimal places and add commas
export function formatNumber(number) {
  return Number(number)
    .toFixed(2)
    .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
}

export function pricingFormatter(params) {
  try {
    return '$' + formatNumber(params.value || params);
  } catch {
    return '$ -';
  }
}
