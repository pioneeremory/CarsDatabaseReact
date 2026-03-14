import './App.css';
import { useState } from 'react';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Login from './pages/Login';
import Signup from './pages/Signup';
import Wines from './pages/Wines';
import Logout from './pages/Logout'
import CarDetail from './pages/CarDetail';
import Home from './pages/Home';


function App() {

  const [formData, setFormData] = useState({ username: '', password: '' });
  const [userToken, setUserToken] = useState(null)

  const handleToken = (token) => {
    setFormData({ username: '', password: '' })
    setUserToken(token)
  }
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
          <Router>
            <Navbar />
            <Routes>
                <Route path="/home" element={<Home/>} /> 
                <Route path="/wines" element={<Wines userToken={userToken}/>} /> 
                <Route path="/signup" element={<Signup handleInputChange={handleInputChange} formData={formData} /> } /> 
                <Route path="/login" element={<Login handleInputChange={handleInputChange} formData={formData} handleToken={handleToken} />} /> 
                <Route path="/logout" element={<Logout userToken={userToken} setUserToken={setUserToken}/>} /> 
                <Route path="/car/:id" element={<CarDetail />}/>

            </Routes>
          </Router>
  );
}

export default App;