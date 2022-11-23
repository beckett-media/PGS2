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


export default function App() {

  // if (false) {
  //   return <Login />
  // }

  return (
    <Page>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PGSMenu />}>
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
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
