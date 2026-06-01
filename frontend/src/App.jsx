import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import MovieDetails from './pages/MovieDetails';
import Movies from './pages/Movies';
import TvShows from './pages/TvShows';
import TvSeriesDetails from './pages/TvSeriesDetails';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';
import { AuthContext } from './context/AuthContext';
import { ShieldX } from 'lucide-react';

function AccountDeletedOverlay() {
  const { accountDeleted, setAccountDeleted } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!accountDeleted) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-red-600/50 rounded-2xl max-w-md w-full p-8 text-center shadow-2xl shadow-red-600/20">
        <div className="w-20 h-20 mx-auto mb-6 bg-red-600/20 rounded-full flex items-center justify-center">
          <ShieldX size={40} className="text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">Account Removed</h2>
        <p className="text-gray-400 mb-6 leading-relaxed">
          Your account has been removed by the administrator. You can no longer rent or purchase content on this platform.
        </p>
        <p className="text-gray-500 text-sm mb-8">
          If you believe this was a mistake, please contact support.
        </p>
        <button
          onClick={() => {
            setAccountDeleted(false);
            navigate('/');
          }}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="bg-[#141414] min-h-screen text-white font-sans overflow-x-hidden">
          <AccountDeletedOverlay />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/tv-shows" element={<TvShows />} />
            <Route path="/tv-series/:id" element={<TvSeriesDetails />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;