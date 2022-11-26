import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

const MarketTracking = () => {
  const authToken = useContext(TokenContext);

  return (
    <div className="MarketTracking w-75 mx-auto">
      <h1>Market Tracking</h1>
    </div>
  );
};

export default MarketTracking;
