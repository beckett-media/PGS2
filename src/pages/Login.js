import styles from './Login.scss';
import { Button, Image } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { SiPalantir } from 'react-icons/si';

const Login = ({ login }) => {
  return (
    <Container className="d-flex align-items-center h-100" fluid>
      <Row className="w-50 mx-auto login-container rounded border">
        <Col lg="6" className="">
          <div class="d-flex justify-content-between flex-column p-4 h-100">
            <div class="d-flex mb-4 align-items-center">
              <img src="/images/beckett-pgs2-logo.png" width="40" height="40" />
              <h5 className="mx-2 mb-0"> PGS 2.0</h5>
            </div>

            <div>
              <h2>Log In.</h2>
              <h6 className="text-secondary mt-4 mb-4">Welcome to Price Guide Software - 2.0 </h6>

              <div className="w-100 d-flex justify-content-center">
                <Button onClick={login}>
                  Log in with Palantir <SiPalantir />{' '}
                </Button>
              </div>
            </div>

            <div className="mt-auto">
              <hr class="border-1 border-top border-secondary" />
              <small className="text-muted">Don't have a Palantir account? Contact your IT administrator.</small>
            </div>
          </div>
        </Col>
        <Col lg="6" className="p-0 d-none d-lg-flex align-items-center img-bg">
          <Image src="/images/beckett_logo.jpeg" rounded fluid />
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
