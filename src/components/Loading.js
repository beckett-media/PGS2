import Spinner from 'react-bootstrap/Spinner';

const Loading = ({ size = 'lg' }) => {
  return (
    <div>
      <Spinner as="span" animation="border" size={size} role="status" aria-hidden="true" />
      <span className="visually-hidden">Loading...</span>
    </div>
  );
};

export default Loading;
