import React, { useState, useEffect, useMemo, useCallback } from 'react';
import produce from 'immer';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';
import Loading from './Loading';
import { findColumnsInRange, updateUnSavedChangesState } from '../utils/string';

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

const PricingGrid = ({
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
  fillable = false,
  editable = true,
  resizable = true,
  loading = false,
  setSelected = null,
  onCellDoubleClicked,
  gridRef,
  height = '60vh',
}) => {
  // const [columnDefs, setColumnDefs] = useState([]);
  const [rowData, setRowData] = useState([]);
  const [startFill, setStartFill] = useState();
  const [fillRange, setFillRange] = useState();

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

  const onCellValueChanged = useCallback(
    (event) => {
      const colField = event.colDef.field;
      const rowIndex = event.rowIndex;
      const changedValue = event.value;
      // const isOriginalValue = changedValue === rowData[rowIndex][colField];
      const itemId = event.data.itemId;
      if (!setUnsavedChanges) return;
      setUnsavedChanges(
        produce((draft) => {
          updateUnSavedChangesState(draft, {
            rowIndex,
            itemId,
            colField,
            changedValue,
            player: event.data.playerName,
            setYear: event.data.setYear,
          });
          // if (!draft[itemId]) {
          //   draft[itemId] = {};
          // }

          // if (colField === 'percentage') {
          //   draft[itemId][colField] = {
          //     changedValue,
          //     player: draft?.[itemId]?.['playerName']?.changedValue || event.data.playerName,
          //     setYear: draft?.[itemId]?.['setYear']?.changedValue || event.data.setYear,
          //     row: rowIndex,
          //   };
          // } else {
          //   draft[itemId][colField] = changedValue;
          // }
        })
      );
    },
    [setUnsavedChanges]
  );

  const onCellClicked = useCallback(
    (params) => {
      const {
        rowIndex,
        value,
        data,
        event: { altKey },
        colDef: { field },
        columnApi: {
          columnModel: { columnDefs },
        },
        api: {
          rowModel: { rowsToDisplay },
        },
      } = params;

      console.log('onCellClicked', rowsToDisplay);

      if (fillRange) {
        setFillRange();
        setStartFill();
      } else if (altKey && startFill) {
        // TODO: Shift key pressed
        if (rowIndex !== startFill.rowIndex && field !== startFill.field) return;

        if (field === startFill.field) {
          const from = startFill.rowIndex < rowIndex ? startFill.rowIndex : rowIndex;
          const to = startFill.rowIndex === from ? rowIndex : startFill.rowIndex;
          setFillRange({
            type: 'col',
            field,
            from,
            to,
            value: startFill.value,
          });

          setUnsavedChanges(
            produce((draft) => {
              for (let i = from; i <= to; i++) {
                updateUnSavedChangesState(draft, {
                  rowIndex: i,
                  itemId: rowsToDisplay[i].data.itemId,
                  colField: field,
                  changedValue: startFill.value,
                  player: data.playerName,
                  setYear: data.setYear,
                });
              }
            })
          );

          // for (let i = fillRange.from; i <= fillRange.to; i++) {
          //   // newData[i][fillRange.field] = fillRange.value;
          //   newData[i] = {
          //     ...newData[i],
          //     [fillRange.field]: fillRange.value,
          //   };
          // }
        } else if (rowIndex === startFill.rowIndex) {
          const fields = findColumnsInRange(columnDefs, startFill.field, field);
          setFillRange({
            type: 'row',
            rowIndex,
            value: startFill.value,
            fields,
          });

          // for (const field of fields) {
          //   // newData[fillRange.rowIndex][field] = fillRange.value;
          //   newData[fillRange.rowIndex] = {
          //     ...newData[fillRange.rowIndex],
          //     [field]: fillRange.value
          //   }
          // }

          setUnsavedChanges(
            produce((draft) => {
              // if (!draft[data.itemId]) {
              //   draft[data.itemId] = {};
              // }

              for (const field of fields) {
                // draft[data.itemId][field] = startFill.value;

                updateUnSavedChangesState(draft, {
                  rowIndex,
                  itemId: data.itemId,
                  colField: field,
                  changedValue: startFill.value,
                  player: data.playerName,
                  setYear: data.setYear,
                });
              }
            })
          );
        }
      } else {
        setStartFill({
          rowIndex,
          field,
          value,
        });
      }
    },
    [startFill, fillRange]
  );

  console.log({ startFill, fillRange });

  const onCellContextMenu = useCallback((params) => {
    console.log('onCellContextMenu', params);
    params.event.stopPropagation();
    params.event.preventDefault();
  }, []);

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

      const itemId = obj.itemId;
      if (itemId && unSavedChanges[itemId]) {
        for (const [key, value] of Object.entries(unSavedChanges[itemId])) {
          console.log({ itemId, key, value });
          if (key === 'percentage') {
            obj[key] = value.changedValue;
          } else {
            obj[key] = value;
          }
        }
      }

      if (!filter) {
        results.push(obj);
      }
    }

    // TODO: Update rowData based on unSavedChanges
    setRowData(results);

    console.count('useEffect');

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, columnHeaders, unSavedChanges]);

  const columnDefs = useMemo(
    () =>
      [...new Set([...columnHeaderOrders, ...columnHeaders])].map((key) => ({
        field: key,
        hide: hiddenHeaders.indexOf(key) >= 0,
        comparator: comparators[key],
        cellClassRules: {
          'unsaved-cell': (params) => {
            // TODO: set true when cell is in fill range (update unSavedChanges state)
            return !!unSavedChanges?.[params.data.itemId]?.[key];
          },
          // 'filling-cell': (params) => {
          //   if (fillRange) {
          //     if (fillRange.type === 'col' && key === fillRange.field) {
          //       return params.rowIndex >= fillRange.from && params.rowIndex <= fillRange.to;
          //     } else if (fillRange.type === 'row' && fillRange.rowIndex === params.rowIndex) {
          //       return fillRange.fields.indexOf(key) >= 0;
          //     }
          //   }
          //   return false;
          // },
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

  const editedData = useMemo(() => {
    if (!fillRange) {
      return rowData;
    }

    const newData = [...rowData];

    if (fillRange.type === 'col') {
      for (let i = fillRange.from; i <= fillRange.to; i++) {
        // newData[i][fillRange.field] = fillRange.value;
        newData[i] = {
          ...newData[i],
          [fillRange.field]: fillRange.value,
        };
      }
    } else if (fillRange.type === 'row') {
      for (const field of fillRange.fields) {
        // newData[fillRange.rowIndex][field] = fillRange.value;
        newData[fillRange.rowIndex] = {
          ...newData[fillRange.rowIndex],
          [field]: fillRange.value,
        };
      }
    }

    return newData;
  }, [rowData, fillRange]);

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
        onCellClicked={fillable ? onCellClicked : undefined}
        noRowsOverlayComponent={loading ? Loading : null}
        key={loading}
        rowSelection={setSelected ? 'multiple' : undefined}
        enableRangeHandle={true}
        // loadingOverlayComponent={Loading}
      ></AgGridReact>
    </div>
  );
};

PricingGrid.propTypes = {
  data: PropTypes.arrayOf(PropTypes.array).isRequired,
  sortable: PropTypes.bool,
  filter: PropTypes.bool,
  fillable: PropTypes.bool,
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
