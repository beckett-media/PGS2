import React, { useState, useEffect, useMemo, useCallback } from 'react';
import produce from 'immer';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';
import Loading from './Loading';
import { findColumnsInRange, updateUnSavedChangesState, pricingFormatter } from '../utils/string';

const pricingColumns = ['currentHighPrice', 'currentLowPrice', 'publishedHighPrice', 'publishedLowPrice'];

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
      fillable = false,
      editable = true,
      resizable = true,
      loading = false,
      setSelected = null,
      onCellDoubleClicked,
      onSelectionChanged: selectionChangedCallback,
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

        if (fillRange) {
          setFillRange();
          setStartFill();
        } else if (altKey && startFill) {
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
          } else if (rowIndex === startFill.rowIndex) {
            const fields = findColumnsInRange(columnDefs, startFill.field, field);
            setFillRange({
              type: 'row',
              rowIndex,
              value: startFill.value,
              fields,
            });

            setUnsavedChanges(
              produce((draft) => {
                for (const field of fields) {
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
      [fillRange, startFill, setUnsavedChanges]
    );

    const onCellContextMenu = useCallback((params) => {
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

      setRowData(results);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, columnHeaders, unSavedChanges]);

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
            editable: editableFuncs[key] || editable,
            valueFormatter: pricingColumns.indexOf(key) >= 0 ? pricingFormatter : undefined,
          },
        })),
      [columnHeaderOrders, columnHeaders, hiddenHeaders, comparators, unSavedChanges, editableFuncs, editable]
    );

    const defaultColDef = useMemo(() => ({ sortable, filter, resizable }), [sortable, filter, resizable]);

    const onRangeSelectionChanged = useCallback((params) => {
      console.log('onRangeSelectionChanged', params);
    }, []);

    const onSelectionChanged = useCallback(
      (params) => {
        if (selectionChangedCallback) {
          selectionChangedCallback(params.api.getSelectedNodes());
        }
      },
      [selectionChangedCallback]
    );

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
          onRangeSelectionChanged={onRangeSelectionChanged}
          onSelectionChanged={onSelectionChanged}
          noRowsOverlayComponent={loading ? Loading : null}
          key={loading}
          rowSelection={setSelected ? 'multiple' : undefined}
          enableRangeHandle={true}
        ></AgGridReact>
      </div>
    );
  }
);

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
  onSelectionChanged: PropTypes.func,
};

export default PricingGrid;
