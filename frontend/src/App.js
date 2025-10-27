import './App.css';
//import router from react-router
import { Routes, Route } from 'react-router';
//import pages
import Home from './pages/Home';
import Login from './pages/Login';
import AddEmployee from './pages/AddEmployee';



function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-employee" element={<AddEmployee />} />
      </Routes>
    </div>
  );
}

export default App;
