import React from 'react'
import LoginForm from './components/LoginForm'
import ListMoto from './components/ListMoto'
import { MotoProvider } from './context/MotoContext'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MotoDetail from './components/MotoDetail';
import { Link } from 'react-router-dom';
const App = () => {
  return (
    <MotoProvider>
        <Router>
            <nav style={{ padding: "1rem", background: "#f8f9fa" }}>
            <Link to="/" style={{ marginRight: "1rem" }}>Login</Link>
            <Link to="/motobikes">Management Moto</Link>
          </nav>
          <Routes>
            <Route path="/motobikes" element={<ListMoto/>}/>
            <Route path="motobikes/moto/:id" element={<MotoDetail />} />
            <Route path='/' element={<LoginForm/>}/>
          </Routes>
        </Router>
    </MotoProvider>
  )
}

export default App
