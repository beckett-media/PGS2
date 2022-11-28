import { createContext } from 'react';
import { useAuth } from 'react-oauth2-pkce';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import PGSMenu from './pages/PGSMenu';
import PGSHome from './pages/PGSHome';
import ImportChecklist from './pages/ImportChecklist';
import SearchAndView from './pages/SearchAndView';
import TestPlayerTeams from './pages/TestPlayerTeams';
import MarketTracking from './pages/MarketTracking';
import ParserValidation from './pages/ParserValidation';
import Login from './pages/Login';
import NoPage from './pages/NoPage';
import Testing from './pages/Testing';
import Page from './components/Page';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-datepicker/dist/react-datepicker.css';
import { Button } from 'react-bootstrap';

export const TokenContext = createContext();

const AppRouter = () => {
  // Authentication Services
  const { authService } = useAuth();
  const login = async () => {
    authService.authorize();
  };
  const logout = async () => {
    authService.logout();
  };

  const appContent = (
    <Page>
      <BrowserRouter className="h-100 d-flex">
        <Routes className="h-100 d-flex">
          <Route path="/" element={<PGSMenu logout={logout} />} className="h-100 d-flex">
            <Route index element={<PGSHome />} className="h-100" />
            <Route path="import-checklist" element={<ImportChecklist />} className="h-100" />
            <Route path="search-and-view" element={<SearchAndView />} className="h-100" />
            <Route path="market-tracking" element={<MarketTracking />} className="h-100" />
            <Route path="parser-validation" element={<ParserValidation />} className="h-100" />
            <Route path="players-teams-testing" element={<TestPlayerTeams />} className="h-100" />
            <Route path="testing" element={<Testing />} className="h-100" />
            <Route path="*" element={<NoPage />} className="h-100" />
          </Route>
        </Routes>
      </BrowserRouter>
    </Page>
  );

  // Check if using bearer token as env var or using oauth login
  if (process.env.REACT_APP_PGS_BEARER_TOKEN) {
    return appContent;
  } else {
    if (authService.isPending()) {
      return (
        <div>
          Loading...
          <br />
          <Button onClick={logout} variant="link">
            Click here if stuck loading
          </Button>
        </div>
      );
    } else if (!authService.isAuthenticated()) {
      return <Login login={login} />;
    } else {
      console.log('Authenticated..');
      console.log('Access Token:', authService.getAuthTokens().access_token);
      // TODO: check if token is still good -- if not, reauthenticate using refresh token
      // (may not be necessary if done when call is made with refresh token)
      return (
        <TokenContext.Provider value={authService.getAuthTokens().access_token}>{appContent}</TokenContext.Provider>
      );
    }
  }
};

export default AppRouter;
