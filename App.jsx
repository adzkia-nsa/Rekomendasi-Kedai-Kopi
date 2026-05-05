import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import Jelajah from './pages/Jelajah';
import Detail from './pages/Detail';
import Masuk from './pages/Masuk';
import Admin from "./pages/Admin";
import Daftar from "./pages/Daftar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/jelajah" element={<Jelajah />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/admin" element={<Admin />} /> 
        <Route path="/daftar" element={<Daftar />} /> 
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;