import React, { useState, useEffect, useMemo, useCallback } from 'react';
import produce from 'immer';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';
import Loading from './Loading';

const pricingColumns = ['currentHighPrice', 'currentLowPrice', 'publishedHighPrice', 'publishedLowPrice'];

// Format number to two decimal places and add commas
function formatNumber(number) {
  return Number(number)
    .toFixed(2)
    .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
}

function pricingFormatter(params) {
  try {
    return '$' + formatNumber(params.value);
  } catch {
    return '$ -';
  }
}

const PricingGrid = React.forwardRef(
  (
    {
      unSavedChanges,
      setUnsavedChanges,
      data = [],
      columnHeaders = [],
      columnHeaderOrders = [],
      hiddenHeaders = [],
      columnsToFilterBy = [],
      comparators = {},
      editableFuncs = {},
      sortable = true,
      filter = true,
      editable = true,
      resizable = true,
      loading = false,
      setSelected = null,
      onCellDoubleClicked,
      height = '60vh',
    },
    gridRef
  ) => {
    // const [columnDefs, setColumnDefs] = useState([]);
    const [rowData, setRowData] = useState([]);

    const onCellValueChanged = useCallback(
      (event) => {
        const colField = event.colDef.field;
        const rowIndex = event.rowIndex;
        const changedValue = event.value;
        const isOriginalValue = changedValue === rowData[rowIndex][colField];
        const itemId = event.data.itemId;
        if (!setUnsavedChanges) return;
        setUnsavedChanges(
          produce((draft) => {
            if (!draft[itemId]) {
              draft[itemId] = {};
            }

            if (colField === 'percentage') {
              draft[itemId][colField] = {
                changedValue,
                player: draft?.[itemId]?.['playerName']?.changedValue || event.data.playerName,
                setYear: draft?.[itemId]?.['setYear']?.changedValue || event.data.setYear,
                row: rowIndex,
              };
            } else {
              draft[itemId][colField] = changedValue;
            }
          })
        );
      },
      [rowData, setUnsavedChanges]
    );

    useEffect(() => {
      if (gridRef && gridRef.current && gridRef.current.columnApi && setSelected !== null) {
        gridRef.current.columnApi.applyColumnState({
          state: [
            {
              colId: setSelected ? 'cardNum' : 'setName',
              sort: setSelected ? 'desc' : 'asc',
            },
          ],
          defaultState: { sort: null },
        });
      } else if (gridRef && gridRef.current && gridRef.current.columnApi && setSelected === null) {
        gridRef.current.columnApi.autoSizeAllColumns();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gridRef?.current, setSelected]);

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
              return !!unSavedChanges?.[params.data.itemId]?.[key];
            },
            'player-match-fail':
              key === 'playerName'
                ? (params) => {
                    return !params.value;
                  }
                : undefined,
          },
          editable: editableFuncs[key] || editable,
          valueFormatter: pricingColumns.indexOf(key) >= 0 ? pricingFormatter : undefined,
        })),
      [columnHeaderOrders, columnHeaders, hiddenHeaders, comparators, unSavedChanges, editableFuncs, editable]
    );

    const defaultColDef = useMemo(() => ({ sortable, filter, resizable }), [sortable, filter, resizable]);

    return (
      <div className="ag-theme-alpine w-100" style={{ height: height }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          onCellValueChanged={setUnsavedChanges ? onCellValueChanged : undefined}
          onCellDoubleClicked={onCellDoubleClicked}
          noRowsOverlayComponent={loading ? Loading : null}
          key={loading}
          rowSelection={setSelected ? 'multiple' : undefined}
          enableRangeHandle={true}
          // loadingOverlayComponent={Loading}
        ></AgGridReact>
      </div>
    );
  }
);

PricingGrid.propTypes = {
  data: PropTypes.arrayOf(PropTypes.array).isRequired,
  sortable: PropTypes.bool,
  filter: PropTypes.bool,
  editable: PropTypes.bool,
  editableFuncs: PropTypes.objectOf(PropTypes.func),
  resizable: PropTypes.bool,
  columnHeaders: PropTypes.arrayOf(PropTypes.string).isRequired,
  columnHeaderOrders: PropTypes.arrayOf(PropTypes.string),
  hiddenHeaders: PropTypes.arrayOf(PropTypes.string),
  columnsToFilterBy: PropTypes.arrayOf(PropTypes.string),
  comparators: PropTypes.objectOf(PropTypes.func),
  unSavedChanges: PropTypes.object,
  setUnsavedChanges: PropTypes.func,
  onCellDoubleClicked: PropTypes.func,
};

export default PricingGrid;
