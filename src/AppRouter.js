import logo from './logo.svg';
import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import PGSMenu from './pages/PGSMenu';
import PGSHome from './pages/PGSHome';
import ImportChecklist from './pages/ImportChecklist';
import SearchAndView from './pages/SearchAndView';
import TestPlayerTeams from './pages/TestPlayerTeams';
import MarketTracking from './pages/MarketTracking';
import Login from './pages/Login';
import NoPage from './pages/NoPage';
import Testing from './pages/Testing';

import 'bootstrap/dist/css/bootstrap.min.css';
import "react-datepicker/dist/react-datepicker.css";
import Page from './components/Page';

import { useAuth } from "react-oauth2-pkce";
import { Button } from 'react-bootstrap';
import { createContext } from 'react';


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

    if (authService.isPending()) {
        return <div>Loading...</div>;
    }
    else if (!authService.isAuthenticated()) {
        return (<Login login={login} />);
    }
    else {
        console.log("Authenticated..");
        console.log("Access Token:", authService.getAuthTokens().access_token);
        return (
            <TokenContext.Provider value={authService.getAuthTokens().access_token}>
                <Page>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<PGSMenu logout={logout} />}>
                                <Route index element={<PGSHome />} />
                                <Route path="import-checklist" element={<ImportChecklist />} />
                                <Route path="search-and-view" element={<SearchAndView />} />
                                <Route path="market-tracking" element={<MarketTracking />} />
                                <Route path="players-teams-testing" element={<TestPlayerTeams />} />
                                <Route path="testing" element={<Testing />} />
                                <Route path="*" element={<NoPage />} />
                            </Route>
                        </Routes>
                    </BrowserRouter>
                </Page>
            </TokenContext.Provider>
        );
    }
}

export default AppRouter;
