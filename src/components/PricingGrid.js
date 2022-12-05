import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import produce from 'immer';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';
import Loading from './Loading';

const PricingGrid = ({
  unSavedChanges,
  setUnsavedChanges,
  data = [],
  columnHeaders = [],
  columnHeaderOrders = [],
  hiddenHeaders = [],
  columnsToFilterBy = [],
  comparators = {},
  sortable = true,
  filter = true,
  editable = true,
  resizable = true,
  loading = false,
}) => {
  // const [columnDefs, setColumnDefs] = useState([]);
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();

  const onCellValueChanged = useCallback(
    (event) => {
      const colField = event.colDef.field;
      const rowIndex = event.rowIndex;
      const changedValue = event.value;
      const isOriginalValue = changedValue === rowData[rowIndex][colField];
      const itemId = event.data.itemId;
      const player = unSavedChanges['playerName']?.[itemId]?.[changedValue] || event.data.playerName;
      let setYear = unSavedChanges['setYear']?.[itemId]?.[changedValue] || event.data.setYear;
      if (!setUnsavedChanges) return;
      setUnsavedChanges(
        produce((draft) => {
          if (!draft[colField]) {
            draft[colField] = {};
          }

          if (colField === 'percentage') {
            draft[colField][itemId] = {
              changedValue,
              player,
              setYear,
              row: rowIndex,
            };
          } else {
            draft[colField][itemId] = {
              changedValue,
              row: rowIndex,
            };
          }
          draft[colField][rowIndex] = changedValue;
          // }
        })
      );
    },
    [rowData, setUnsavedChanges]
  );

  useEffect(() => {
    const results = [];
    for (const row of data) {
      const obj = {};
      let filter = false;
      for (let i = 0; i < columnHeaders.length; i++) {
        if (
          columnsToFilterBy.indexOf(columnHeaders[i]) >= 0 &&
          (row[i] === '' || row[i] === undefined || row[i] === null)
        ) {
          filter = true;
          break;
        }

        obj[columnHeaders[i]] = row[i];
      }

      if (!filter) {
        results.push(obj);
      }
    }

    setRowData(results);

    if (setUnsavedChanges) {
      setUnsavedChanges({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, columnHeaders]);

  const columnDefs = useMemo(
    () =>
      [...new Set([...columnHeaderOrders, ...columnHeaders])].map((key) => ({
        field: key,
        hide: hiddenHeaders.indexOf(key) >= 0,
        comparator: comparators[key],
        cellClassRules: {
          'unsaved-cell': (params) => {
            return !!unSavedChanges?.[key]?.[params.rowIndex];
          },
        },
      })),
    [columnHeaderOrders, columnHeaders, hiddenHeaders, comparators, unSavedChanges]
  );

  const defaultColDef = useMemo(
    () => ({ sortable, filter, editable, resizable }),
    [sortable, filter, editable, resizable]
  );

  return (
    <div className="ag-theme-alpine w-100" style={{ height: '60vh' }}>
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onCellValueChanged={setUnsavedChanges ? onCellValueChanged : undefined}
        noRowsOverlayComponent={loading ? Loading : null}
        key={loading}
        // loadingOverlayComponent={Loading}
      ></AgGridReact>
    </div>
  );
};

PricingGrid.propTypes = {
  data: PropTypes.arrayOf(PropTypes.array).isRequired,
  sortable: PropTypes.bool,
  filter: PropTypes.bool,
  editable: PropTypes.bool,
  resizable: PropTypes.bool,
  columnHeaders: PropTypes.arrayOf(PropTypes.string).isRequired,
  columnHeaderOrders: PropTypes.arrayOf(PropTypes.string),
  hiddenHeaders: PropTypes.arrayOf(PropTypes.string),
  columnsToFilterBy: PropTypes.arrayOf(PropTypes.string),
  comparators: PropTypes.objectOf(PropTypes.func),
  unSavedChanges: PropTypes.object,
  setUnsavedChanges: PropTypes.func,
};

export default PricingGrid;
