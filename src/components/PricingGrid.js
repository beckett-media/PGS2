import React, { useState, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';

const defaultColDef = {
  sortable: true,
  filter: true,
  editable: true,
  resizable: true,
};

const PricingGrid = ({ data = [], columnHeaders = [] }) => {
  const [columnDefs] = useState(columnHeaders.map((key) => ({ field: key })));
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();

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

  return (
    <div className="ag-theme-alpine w-100 h-100">
      <AgGridReact ref={gridRef} rowData={rowData} columnDefs={columnDefs} defaultColDef={defaultColDef}></AgGridReact>
    </div>
  );
};

PricingGrid.propTypes = {
  data: PropTypes.arrayOf(PropTypes.array).isRequired,
  columnHeaders: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default PricingGrid;
