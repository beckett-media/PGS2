import React, { useState, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import PropTypes from 'prop-types';

const defaultColDef = {
  sortable: true,
  filter: true,
  editable: true,
  resizable: true,
};

const Table = ({ width = 600, height = 400, rowData = [] }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const gridRef = useRef();

  useEffect(() => {
    if (Array.isArray(rowData) && rowData.length > 1) {
      setColumnDefs(Object.keys(rowData[0]).map((key) => ({ field: key })));
    } else {
      setColumnDefs([]);
    }
  }, [rowData]);

  return (
    <div className="ag-theme-alpine" style={{ width, height }}>
      <AgGridReact ref={gridRef} rowData={rowData} columnDefs={columnDefs} defaultColDef={defaultColDef}></AgGridReact>
    </div>
  );
};

Table.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  rowData: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default Table;
