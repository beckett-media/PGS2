import { Scatter } from 'react-chartjs-2';
import { EBAY_COL } from '../utils/constants';

const scatterOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Price',
      },
    },
    x: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Grade',
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: 'Prices by Grade',
    },
  },
};

const scatterData = {
  datasets: [
    {
      label: 'Data Loading',
      data: Array.from({ length: 0 }, () => ({
        x: 0,
        y: 0,
      })),
      backgroundColor: 'rgba(255, 99, 132, 1)',
    },
  ],
};

function ConvertMarketData(data) {
  const convertedData = data
    .filter((row) => row[EBAY_COL['grade']] !== '' && row[EBAY_COL['grade']] <= 10.0)
    .map((row) => ({
      x: parseFloat(row[EBAY_COL['grade']]),
      y: parseFloat(row[EBAY_COL['salePrice']]),
    }));
  return {
    datasets: [
      {
        data: convertedData,
        backgroundColor: 'rgba(255, 99, 132, 1)',
      },
    ],
  };
}

export default function MarketDataScatter({ data }) {
  if (data && data.length > 0) {
    return <Scatter data={ConvertMarketData(data)} options={scatterOptions} />;
  } else {
    return <Scatter data={scatterData} options={scatterOptions} />;
  }
}
