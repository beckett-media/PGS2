import logo from './logo.svg';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-datepicker/dist/react-datepicker.css';
import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-alpine.css';

import { AuthProvider, AuthService } from 'react-oauth2-pkce';
import AppRouter from './AppRouter';
import './App.scss';
import * as API from './services/API';

const authService = new AuthService({
  clientId: API.APP_CLIENT_ID,
  location: window.location,
  provider: API.AUTH_PROVIDER,
  tokenEndpoint: API.TOKEN_ENDPOINT,
  authorizeEndpoint: API.AUTH_ENDPOINT,
  redirectUri: API.REDIRECT_URI,
  scopes: API.PERMISSIONS,
});

const App = () => {
  return (
    <AuthProvider authService={authService}>
      <AppRouter />
    </AuthProvider>
  );
};

export default App;
