import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { RecipeProvider } from './Context/RecipeContext'; 
import Navbar from './Components/Navbar';
import Footer from './Components/Footer'; 
import Home from './Pages/Home';
import Recipes from './Pages/Recipes';
import Favorites from './Pages/Favorites';
import Detail from './Pages/Detail';
import Profile from './Pages/Profile';
import Login from './Pages/Login';

const Layout = ({ children }) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isLoginPage = location.pathname === '/login';
  const showNavAndFooter = !isHomePage && !isLoginPage;

  return (
    <>
      {showNavAndFooter && <Navbar />}
      <main className="min-h-screen bg-black text-white">
        {children}
      </main>
      {showNavAndFooter && <Footer />}
    </>
  );
};

export default function App() {
  return (
    <RecipeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipe/:id" element={<Detail />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </RecipeProvider>
  );
}