import { Button } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';

const Login = ({ login }) => {
  return (
    <div className="Login w-75 mx-auto">
      <Card className="w-50 mx-auto mt-5">
        <Card.Header>
          Welcome to PGS 2.0 – Please Login Below
        </Card.Header>
        <Card.Body>
          <Button onClick={login}>Login</Button>
        </Card.Body>
      </Card>

    </div>
  );
};

export default Login;
