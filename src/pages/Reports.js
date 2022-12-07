import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

const Reports = () => {
  const oauthToken = useContext(TokenContext);

  return (
    <div>
      <h1>Reports</h1>
      <p>Coming soon...</p>
    </div>
  );
};

export default Reports;
