import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from "./components/Navbar";
import Home from "./components/Home";  
import HomePage from './components/HomePage';
import Login from "./components/Login";
import Training from "./components/Training";
import Services from './components/Services';
import Dashboard from "./components/Dashboard";
import Footer from './components/Footar';

export default function App() {
  return (
    <div className="App">
      <Navbar/>
      <Home/>
      <HomePage/>
      <Training/>
      <Services/>
      <Dashboard/>
      <Footer/>
    </div>
  );
}


