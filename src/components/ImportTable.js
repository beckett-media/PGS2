import React from 'react';
import PricingGrid from './PricingGrid';
import styles from '../pages/ImportChecklist.module.scss';

export default function ImportTable({ data, columnValidationStatus }) {
  return (
    <>
      {columnValidationStatus?.status ? (
        <PricingGrid columnHeaders={data[0]} data={data.slice(1)} editable={false} className={styles.pricingGrid} />
      ) : null}
    </>
  );
}
