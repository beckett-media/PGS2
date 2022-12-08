import { EBAY_COL } from '../utils/constants';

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

function SetMarketSection({ setData, graded }) {
  setData = Array.from(new Set(setData)).sort((a, b) => {
    let saleA = a[EBAY_COL['salePrice']] ? parseFloat(a[EBAY_COL['salePrice']]) : -10;
    let saleB = b[EBAY_COL['salePrice']] ? parseFloat(b[EBAY_COL['salePrice']]) : -10;
    return saleB - saleA;
  });
  const hiPrice = setData[0][EBAY_COL['hiPrice']];
  const loPrice = setData[0][EBAY_COL['loPrice']];
  const setName = setData[0][EBAY_COL['setName']];
  const setYear = setData[0][EBAY_COL['setYear']];
  const itemName = setData[0][EBAY_COL['defaultDescription']];
  const cardNum = setData[0][EBAY_COL['cardNumber']];
  const totalPrice = setData.reduce((acc, curr) => {
    return acc + parseFloat(curr[EBAY_COL['salePrice']]);
  }, 0);
  const avgPrice = totalPrice / setData.length;
  return `<ListGroup.Item>
        <Row className="mt-3 mb-1">
          <h3>
            ${setYear} ${setName}
          </h3>
          <h4>
            #${cardNum} ${itemName}
          </h4>
          <table class="modified-table-prices">
            <tr>
              <td>Hi: ${removeNaNsAndFormat(hiPrice)}</td>
              <td>Lo: ${removeNaNsAndFormat(loPrice)}</td>
              <td>Avg. Price: ${removeNaNsAndFormat(avgPrice)}</td>
            </tr>
          </table>
        </Row>
        <Row className="p-2">
          <column md=${9}>
            <table class="modified-table-striped">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Price</th>
                  <th>Shipping</th>
                  <th>Percentile</th>
                  ${graded ? '<th>Grade</th>' : ''}
                  <th>Bid Count</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                ${setData
                  .map(
                    (sale) => `<tr>
                    <td> eBay </td>
                    <td> ${removeNaNsAndFormat(sale[EBAY_COL['salePrice']])} </td>
                    <td> ${removeNaNsAndFormat(sale[EBAY_COL['shipPrice']] - sale[EBAY_COL['salePrice']])} </td>
                    <td> ${
                      ((parseFloat(sale[EBAY_COL['salePrice']]) / parseFloat(hiPrice)) * 100).toFixed(2) + '%'
                    } </td>
                    ${graded ? `<td> ${removeNaNs(sale[EBAY_COL['grade']])} </td>` : ''}
                    <td> ${sale[EBAY_COL['bidCount']]} </td>
                    <td style="text-align: right;"> ${timeConverter(sale[EBAY_COL['dateSold']])} </td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </column>
        </Row>
      </ListGroup.Item>`;
}

function GroupData(data) {
  const groupedData = Array.from(new Set(data)).reduce((acc, curr) => {
    if (acc[curr[EBAY_COL['itemID']]]) {
      acc[curr[EBAY_COL['itemID']]].push(curr);
    } else {
      acc[curr[EBAY_COL['itemID']]] = [curr];
    }
    return acc;
  }, {});
  return Object.values(groupedData).sort((a, b) => {
    if (
      a[0][EBAY_COL['setYear']] < b[0][EBAY_COL['setYear']] ||
      (a[0][EBAY_COL['setYear']] === b[0][EBAY_COL['setYear']] && a[0][EBAY_COL['setName']] < b[0][EBAY_COL['setName']])
    ) {
      return -1;
    } else return 1;
  });
}

export default function GenerateMarketTrackingData({ data, graded }) {
  const groupedData = GroupData(data);
  return `<Col>
      <ListGroup>
        ${groupedData.map((set) => SetMarketSection({ setData: set, graded })).join('')}
      </ListGroup>
    </Col>`;
}
