import { Bar } from 'react-chartjs-2';
import { EBAY_COL } from '../utils/constants';

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: 'Number of Sales Over Time',
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Number of Sales',
      },
    },
    x: {
      title: {
        display: true,
        text: 'Week',
      },
    },
  },
};

const barData = {
  labels,
  datasets: [
    {
      label: 'Price Distribution',
      data: labels.map(() => Math.random() * 10),
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
  ],
};

function ConvertMarketData(data) {
  const salesByWeek = data.reduce((acc, row) => {
    const date = Date.parse(row[EBAY_COL['dateSold']]);
    const week = Math.floor(date / (1000 * 60 * 60 * 24 * 7));
    if (acc[week]) {
      acc[week] += 1;
    } else {
      acc[week] = 1;
    }
    return acc;
  }, {});
  const convertedData = Object.keys(salesByWeek).map((day) => salesByWeek[day]);
  console.log(salesByWeek);
  return {
    datasets: [
      {
        label: 'Price Distribution',
        data: convertedData,
        backgroundColor: 'rgba(255, 99, 132, 1)',
      },
    ],
  };
}

export default function MarketDataBar({ data }) {
  if (data && data.length > 0) {
    return <Bar data={ConvertMarketData(data)} options={barOptions} />;
  } else {
    return <Bar data={barData} options={barOptions} />;
  }
}
