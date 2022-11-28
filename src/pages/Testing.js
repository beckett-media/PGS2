import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

const Testing = () => {
  // Retrieve token from context
  const token = useContext(TokenContext);

  console.log('Token:', token);
  return (
    <div className="Testing w-75 mx-auto">
      <h1>Testing</h1>
      <p>{token ? token.access_token : 'No oauth Token'}</p>
      <p>{process.env.REACT_APP_PGS_BEARER_TOKEN ? process.env.REACT_APP_PGS_BEARER_TOKEN : 'No Bearer Token'}</p>
      {[...Array(10).keys()].map((_, val) => {
        return <span key={val}> {val} </span>;
      })}
    </div>
  );
};

export default Testing;
