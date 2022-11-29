import React from 'react';
import PricingGrid from './PricingGrid';

export default function ImportTable({ data, columnValidationStatus }) {
  console.log({ data });
  return (
    <div style={{ height: 500 }}>
      {columnValidationStatus?.status ? <PricingGrid columnHeaders={data[0]} data={data.slice(1)} /> : null}
    </div>
  );
}
