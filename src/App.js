import logo from './logo.svg';
import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ImportChecklist from './pages/ImportChecklist';
import PGSMenu from './pages/PGSMenu';
import PGSHome from './pages/PGSHome';
import NoPage from './pages/NoPage';
import Testing from './pages/Testing';

import 'bootstrap/dist/css/bootstrap.min.css';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PGSMenu />}>
          <Route index element={<PGSHome />} />
          <Route path="import-checklist" element={<ImportChecklist />} />
          <Route path="testing" element={<Testing />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
