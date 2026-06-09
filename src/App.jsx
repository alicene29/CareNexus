import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import BirthRegistration from './pages/BirthRegistration';
import AntenatalRegistration from './pages/AntenatalRegistration';
import Records from './pages/Records';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  // Check login status
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Always accessible pages */}
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="contact" element={<Contact />} />
        
        {/* Birth Registration - redirect if not logged in */}
        <Route 
          path="birth" 
          element={isLoggedIn ? <BirthRegistration /> : <Navigate to="/login" />} 
        />
        
        {/* Antenatal Registration */}
        <Route 
          path="antenatal" 
          element={isLoggedIn ? <AntenatalRegistration /> : <Navigate to="/login" />} 
        />
        
        {/* Records */}
        <Route 
          path="records" 
          element={isLoggedIn ? <Records /> : <Navigate to="/login" />} 
        />
        
        {/* About */}
        <Route 
          path="about" 
          element={isLoggedIn ? <About /> : <Navigate to="/login" />} 
        />
      </Route>
    </Routes>
  );
}

export default App;