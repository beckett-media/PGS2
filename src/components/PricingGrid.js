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
    const [rowData, setRowData] = useState([]);
    const [startFill, setStartFill] = useState();
    const [fillRange, setFillRange] = useState();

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
      [setUnsavedChanges]
    );

    const onCellClicked = useCallback(
      (params) => {
        const {
          rowIndex,
          colDef: { field },
        } = params;
        if (fillRange) {
          setFillRange();
          setStartFill();
        } else if (!startFill) {
          setStartFill({
            rowIndex,
            field,
          });
        } else {
          // TODO: Shift key pressed
          if (rowIndex !== startFill.rowIndex && field !== startFill.field) return;

          if (field === startFill.field) {
            const from = startFill.rowIndex < rowIndex ? startFill.rowIndex : rowIndex;
            setFillRange({
              type: 'col',
              field,
              from,
              to: startFill.rowIndex === from ? rowIndex : startFill.rowIndex,
            });
          } else if (rowIndex === startFill.rowIndex) {
            // TODO;
          }
        }
      },
      [startFill, fillRange]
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
        })),
      [columnHeaderOrders, columnHeaders, hiddenHeaders, comparators, unSavedChanges, editableFuncs, editable]
    );

    const defaultColDef = useMemo(() => ({ sortable, filter, resizable }), [sortable, filter, resizable]);
    const onCellContextMenu = useCallback((params) => {
      params.event.stopPropagation();
      params.event.preventDefault();
    }, []);

    return (
      <div className="ag-theme-alpine w-100" style={{ height: height }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          onCellValueChanged={setUnsavedChanges ? onCellValueChanged : undefined}
          onCellDoubleClicked={onCellDoubleClicked}
          onCellContextMenu={onCellContextMenu}
          onCellClicked={onCellClicked}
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
