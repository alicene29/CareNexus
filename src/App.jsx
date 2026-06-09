import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Components/Layout';
import Home from './Pages/Home';
import Login from './Pages/Login';
import BirthRegistration from './Pages/BirthRegistration';
import AntenatalRegistration from './Pages/AntenatalRegistration';
import Records from './Pages/Records';
import About from './Pages/About';
import Contact from './Pages/Contact';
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