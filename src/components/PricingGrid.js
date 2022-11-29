import React, { useState, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';

const defaultColDef = {
  sortable: true,
  filter: true,
  editable: true,
  resizable: true,
};

const PricingGrid = ({ rowData = [], columnHeaders = [] }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const gridRef = useRef();

  useEffect(() => {
    if (columnHeaders.length === 0) {
      if (Array.isArray(rowData) && rowData.length > 1) {
        setColumnDefs(Object.keys(rowData[0]).map((key) => ({ field: key, headerName: key.toUpperCase() })));
      } else {
        setColumnDefs([]);
      }
    } else {
      setColumnDefs(columnHeaders);
    }

    if (Array.isArray(rowData) && rowData.length > 1) {
    }
  }, [rowData, columnHeaders]);

  return (
    <div className="ag-theme-alpine w-100 h-100">
      <AgGridReact ref={gridRef} rowData={rowData} columnDefs={columnDefs} defaultColDef={defaultColDef}></AgGridReact>
    </div>
  );
};

PricingGrid.propTypes = {
  rowData: PropTypes.arrayOf(PropTypes.array).isRequired,
  columnHeaders: PropTypes.arrayOf(PropTypes.string),
};

export default PricingGrid;
