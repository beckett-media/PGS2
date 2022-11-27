import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import IntersectionSearch from '../components/IntersectionSearch';

const MarketTracking = () => {
  const authToken = useContext(TokenContext);

  return (
    <div className="SearchAndView d-flex flex-grow-1" style={{ "flexDirection": "column" }}>
      <IntersectionSearch>
      </IntersectionSearch>
    </div>
  );
};

export default MarketTracking;
