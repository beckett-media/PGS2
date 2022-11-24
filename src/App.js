import logo from './logo.svg';
import './App.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-datepicker/dist/react-datepicker.css';

import { AuthProvider, AuthService } from 'react-oauth2-pkce';
import AppRouter from './AppRouter';

const authService = new AuthService({
  clientId: 'ae43d980272dde55d5667051144f2e74',
  location: window.location,
  provider: 'https://beckett.palantirfoundry.com/multipass/api/oauth2',
  tokenEndpoint: 'https://beckett.palantirfoundry.com/multipass/api/oauth2/token',
  authorizeEndpoint: 'https://beckett.palantirfoundry.com/multipass/api/oauth2/authorize',
  redirectUri: 'http://localhost:3000/',
  scopes: [
    'api:read-data',
    'api:write-data',
    'function-executor:execute-function',
    'function-registry:read-function',
    'offline_access',
  ],
});

const App = () => {
  return (
    <AuthProvider authService={authService}>
      <AppRouter />
    </AuthProvider>
  );
};

export default App;
