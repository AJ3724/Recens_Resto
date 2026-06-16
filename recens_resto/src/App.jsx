import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ExpirySetup from './pages/ExpirySetup';
import MyFridge from './pages/MyFridge';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExpirySetup />} />
        <Route path="/fridge" element={<MyFridge />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;