import { Button } from "react-bootstrap";
import * as auth from "../services/authentication";

const corsProxy = "https://cors-pgs.herokuapp.com/"
const baseURL = `${corsProxy}https://beckett.palantirfoundry.com//multipass/api/oauth2/authorize`;
// TODO: register client app with foundry to get client ID
const clientId = "1234";
const redirectURI = "";
// TODO: implement random state generation and storage to check that returned state is the same as sent state
const requestState = "1234";


const Login = () => {

    const authenticate = () => {
        let codeVerifier = auth.getCodeVerifier();
        console.log("Code Verifier:", codeVerifier);
        auth.getCodeChallenge(codeVerifier).then(codeChallenge => {
            console.log("Code Challenge:", codeChallenge);
            fetch(baseURL + new URLSearchParams({
                response_type: 'code',
                client_id: clientId,
                redirect_uri: redirectURI,
                scope: 'api:read-data api:write-data',
                state: requestState,
                code_challenge: codeChallenge,
                code_challenge_method: 'S256'
            }));
        });
    }

    return (
        <div className="Login">
            <Button onClick={authenticate}>Login</Button>
        </div>
    );
}

export default Login;
