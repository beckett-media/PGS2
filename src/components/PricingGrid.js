import React, { useState, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';

const PricingGrid = ({
  data = [],
  columnHeaders = [],
  hidenHeaders = [],
  sortable = true,
  filter = true,
  editable = true,
  resizable = true,
}) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();

  const onCellValueChanged = (event) => {
    console.log('onCellValueChanged', event);
  };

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

  useEffect(() => {
    setColumnDefs(columnHeaders.map((key) => ({ field: key, hide: hidenHeaders.indexOf(key) >= 0 })));
  }, [columnHeaders, hidenHeaders]);

  return (
    <div className="ag-theme-alpine w-100 h-100">
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={{ sortable, filter, editable, resizable }}
        onCellValueChanged={onCellValueChanged}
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
  hidenHeaders: PropTypes.arrayOf(PropTypes.string),
};

export default PricingGrid;
