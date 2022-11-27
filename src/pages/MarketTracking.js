import { useContext } from 'react';
import { useEffect, useState } from 'react';
import { TokenContext } from '../AppRouter';
import IntersectionSearch from '../components/IntersectionSearch';
import * as items from '../functions/items';

const MarketTracking = () => {
  const authToken = useContext(TokenContext);

  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active
  const [queryActive, setQueryActive] = useState(false);

  async function handleToggleQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      items.intersectionSearchDriver(intersectionTerms).then((res) => {
        alert('Generate report');
      });
    } else {
      alert('Hide report');
    }
    setQueryActive(!queryActive);
  }

  return (
    <div className="SearchAndView d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
      <IntersectionSearch
        intersectionTerms={intersectionTerms}
        setIntersectionTerms={(args) => {
          setIntersectionTerms(args);
        }}
        queryActive={queryActive}
        handleToggleQuery={handleToggleQuery}
      ></IntersectionSearch>
    </div>
  );
};

export default MarketTracking;
