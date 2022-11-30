import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';
import Loading from './Loading';

const PricingGrid = ({
  data = [],
  columnHeaders = [],
  hiddenHeaders = [],
  sortable = true,
  filter = true,
  editable = true,
  resizable = true,
  loading = false,
}) => {
  // const [columnDefs, setColumnDefs] = useState([]);
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();

  const onCellValueChanged = useCallback((event) => {
    console.log('onCellValueChanged', event);
  }, []);

  useEffect(() => {
    const results = [];
    for (const row of data) {
      const obj = {};
      for (let i = 0; i < columnHeaders.length; i++) {
        obj[columnHeaders[i]] = row[i];
      }
      results.push(obj);
    }

    setRowData(results);
  }, [data, columnHeaders]);

  const columnDefs = useMemo(
    () => columnHeaders.map((key) => ({ field: key, hide: hiddenHeaders.indexOf(key) >= 0 })),
    [columnHeaders, hiddenHeaders]
  );

  const defaultColDef = useMemo(
    () => ({ sortable, filter, editable, resizable }),
    [sortable, filter, editable, resizable]
  );

  return (
    <div className="ag-theme-alpine w-100 h-100">
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onCellValueChanged={onCellValueChanged}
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
  hiddenHeaders: PropTypes.arrayOf(PropTypes.string),
};

export default PricingGrid;
