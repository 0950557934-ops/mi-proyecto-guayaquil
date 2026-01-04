import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Noticias from './pages/Noticias';
import Mortalidad from './pages/Mortalidad';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Noticias />} />
        <Route path="/mortalidad" element={<Mortalidad />} />
      </Routes>
    </Router>
  );
}

export default App;