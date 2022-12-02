import React, { useRef } from 'react';
import { EBAY_COL } from '../utils/constants';
import useVisible from '../utils/useVisible';

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const removeNaNsAndFormat = (number) => {
  if (Number.isNaN(number)) {
    return '-';
  } else {
    return formatter.format(number);
  }
};

const removeNaNs = (number) => {
  if (Number.isNaN(number)) {
    return '-';
  } else {
    return number;
  }
};

function timeConverter(UNIX_timestamp) {
  var a = new Date(UNIX_timestamp * 1);
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var year = a.getFullYear();
  var month = months[a.getMonth()];
  var date = a.getDate();
  var time = `${month} ${date}, ${year}`;
  return time;
}

export default function SetMarketRow({ rowData }) {
  const ref = useRef();
  const isVisible = useVisible(ref);
  const hiPrice = rowData[EBAY_COL['hiPrice']];
  const salePrice = removeNaNsAndFormat(rowData[EBAY_COL['salePrice']]);
  const shipping = removeNaNsAndFormat(rowData[EBAY_COL['shipPrice']] - rowData[EBAY_COL['salePrice']]);
  const percentile =
    removeNaNs(((parseFloat(rowData[EBAY_COL['salePrice']]) / parseFloat(hiPrice)) * 100).toFixed(2)) + '%';
  const bidCount = removeNaNs(rowData[EBAY_COL['bidCount']]);
  const dateSold = timeConverter(rowData[EBAY_COL['dateSold']]);
  return (
    <tr ref={ref}>
      <td> eBay </td>
      <td> {salePrice} </td>
      <td> {shipping} </td>
      <td> {percentile} </td>
      <td> {bidCount} </td>
      <td> {dateSold} </td>
    </tr>
  );
}
