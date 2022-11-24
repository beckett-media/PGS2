import { Button } from "react-bootstrap";


const Login = ({ login }) => {

    return (
        <div className="Login">
            <Button onClick={login}>Login</Button>
        </div>
    );
}

export default Login;
