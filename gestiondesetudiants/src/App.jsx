import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Note from './Note';
import Contact from './Contact';
import Entete from './Entete';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Entete />
        
        <main className="py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes" element={<Note />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;