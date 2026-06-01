import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { rentalService } from '../services/api';
import { Trash2, CreditCard, Film, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, getCartTotal, clearCart } = useCart();
  const { user } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!user) {
      setError('Please sign in to checkout.');
      setTimeout(() => navigate('/login'), 2000);
      return;
    }
    
    setIsCheckingOut(true);
    setError('');
    
    try {
      // Process items sequentially
      for (const item of cartItems) {
        const isTvSeries = String(item.movie.id).startsWith('tv-');
        const realId = isTvSeries ? String(item.movie.id).replace('tv-', '') : item.movie.id;

        if (isTvSeries) {
          if (item.type === 'RENT') {
            await rentalService.rentTvSeries(realId);
          } else if (item.type === 'BUY') {
            await rentalService.buyTvSeries(realId);
          }
        } else {
          if (item.type === 'RENT') {
            await rentalService.rentMovie(realId);
          } else if (item.type === 'BUY') {
            await rentalService.buyMovie(realId);
          }
        }
      }
      
      setSuccess('Checkout complete! Your movies are now in your list.');
      clearCart();
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
      
    } catch (err) {
      console.error(err);
      setError(err.response?.data || 'Checkout failed. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <div className="min-h-screen bg-[#141414] pt-24 px-4 flex flex-col items-center justify-center">
        <Film size={64} className="text-gray-600 mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added any movies yet.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-bold transition-colors"
        >
          Browse Movies
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#141414] pt-24 px-4 md:px-12 lg:px-24">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 border-l-4 border-red-600 pl-4">Shopping Cart</h1>

      {success && (
        <div className="bg-green-500/20 border border-green-500 text-green-400 p-4 rounded mb-8 text-center text-lg font-medium">
          {success}
        </div>
      )}

      {error && (
        <div className="bg-red-600/20 border border-red-600 text-white p-4 rounded mb-8 text-center text-lg font-medium">
          {error}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-[#181818] border border-gray-800 rounded-xl p-4 flex gap-6 items-center">
                <img 
                  src={item.movie.imageUrl} 
                  alt={item.movie.title} 
                  className="w-24 h-36 object-cover rounded shadow-md"
                />
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{item.movie.title}</h3>
                  <div className="text-sm text-gray-400 mb-3">{item.movie.genre} • {item.movie.releaseYear}</div>
                  <span className={`inline-block px-2 py-1 text-xs font-bold rounded ${item.type === 'RENT' ? 'bg-blue-600/20 text-blue-500 border border-blue-600/50' : 'bg-purple-600/20 text-purple-500 border border-purple-600/50'}`}>
                    {item.type === 'RENT' ? '48-Hour Rental' : 'Digital Purchase'}
                  </span>
                </div>

                <div className="text-right flex flex-col items-end gap-4">
                  <div className="text-2xl font-bold text-white">${item.price.toFixed(2)}</div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-red-500 transition-colors p-2"
                    title="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-[#181818] border border-gray-800 rounded-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Tax (0%)</span>
                  <span>$0.00</span>
                </div>
                <div className="border-t border-gray-700 pt-4 flex justify-between text-white font-bold text-2xl">
                  <span>Total</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isCheckingOut || (!user && cartItems.length > 0)}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-4 rounded font-bold text-lg flex justify-center items-center gap-2 transition-colors"
              >
                {isCheckingOut ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CreditCard size={20} />
                    {user ? 'Secure Checkout' : 'Sign in to Checkout'}
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-gray-500 mt-4">
                By completing your purchase you agree to NetRental's Terms of Service.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
