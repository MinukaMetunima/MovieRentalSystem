import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import ReviewSection from '../components/ReviewSection';
import { CalendarDays, Clock, PlayCircle, Lock, Eye, EyeOff, User } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [movies, setMovies] = useState([]);
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [activeTab, setActiveTab] = useState('rentals'); // 'rentals' or 'account'

    // Change password state
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [pwToast, setPwToast] = useState(null);
    const [pwLoading, setPwLoading] = useState(false);

    const fetchData = async () => {
        try {
            const [moviesRes, rentalsRes] = await Promise.all([
                api.get('/movies'),
                api.get('/rentals/my')
            ]);
            setMovies(moviesRes.data);
            setRentals(rentalsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const rentMovie = async (movieId) => {
        try {
            await api.post(`/rentals/rent/${movieId}`);
            fetchData();
        } catch (error) {
            alert(error.response?.data || 'Error renting movie');
        }
    };

    const returnMovie = async (rentalId) => {
        try {
            await api.post(`/rentals/return/${rentalId}`);
            fetchData();
        } catch (error) {
            alert(error.response?.data || 'Error returning movie');
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            setPwToast({ message: 'New passwords do not match.', type: 'error' });
            setTimeout(() => setPwToast(null), 3000);
            return;
        }
        if (newPassword.length < 6) {
            setPwToast({ message: 'Password must be at least 6 characters.', type: 'error' });
            setTimeout(() => setPwToast(null), 3000);
            return;
        }
        setPwLoading(true);
        try {
            const res = await api.post('/auth/change-password', { currentPassword, newPassword });
            setPwToast({ message: res.data || 'Password changed successfully!', type: 'success' });
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            setPwToast({ message: error.response?.data || 'Failed to change password.', type: 'error' });
        } finally {
            setPwLoading(false);
            setTimeout(() => setPwToast(null), 3000);
        }
    };

    if (loading) return <div className="text-center py-20">Loading dashboard...</div>;

    const activeRentals = rentals.filter(r => r.status === 'RENTED');
    const pastRentals = rentals.filter(r => r.status === 'RETURNED');
    const boughtItems = rentals.filter(r => r.status === 'BOUGHT');

    return (
        <div className="pt-24 px-4 md:px-12 lg:px-24 pb-12">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">My Account</h2>
                <p className="text-gray-400">Manage your rentals, purchases, and account settings.</p>
            </div>

            {/* Tab Switcher */}
            <div className="flex gap-2 mb-8 border-b border-neutral-800 pb-4">
                <button
                    onClick={() => setActiveTab('rentals')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-all ${
                        activeTab === 'rentals' ? 'bg-red-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a]'
                    }`}
                >
                    <PlayCircle size={16} /> My List
                </button>
                <button
                    onClick={() => setActiveTab('account')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-all ${
                        activeTab === 'account' ? 'bg-red-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a]'
                    }`}
                >
                    <Lock size={16} /> Account Settings
                </button>
            </div>

            {activeTab === 'rentals' && (
                <>
                    {/* Active Rentals */}
                    {activeRentals.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                                <PlayCircle className="mr-2 text-red-600" /> Currently Rented
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {activeRentals.map(rental => (
                                    <div key={rental.id} className="bg-[#181818] border border-neutral-800 rounded p-5 hover:bg-neutral-900 transition-colors">
                                        <h4 className="font-bold text-lg mb-2 text-white">{rental.movieTitle}</h4>
                                        <div className="flex items-center text-sm text-gray-400 mb-4">
                                            <Clock size={14} className="mr-1.5" /> Rented on: {new Date(rental.rentalDate).toLocaleDateString()}
                                        </div>
                                        <button 
                                            onClick={() => returnMovie(rental.id)}
                                            className="w-full bg-white hover:bg-gray-200 text-black font-bold py-2 rounded transition-colors"
                                        >
                                            Return
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Bought Items */}
                    {boughtItems.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                                <CalendarDays className="mr-2 text-green-500" /> Purchased
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {boughtItems.map(rental => (
                                    <div key={rental.id} className="bg-[#181818] border border-neutral-800 rounded p-5">
                                        <h4 className="font-bold text-lg mb-2 text-white">{rental.movieTitle}</h4>
                                        <div className="flex items-center text-sm text-gray-400 mb-2">
                                            <Clock size={14} className="mr-1.5" /> Purchased on: {new Date(rental.rentalDate).toLocaleDateString()}
                                        </div>
                                        <span className="inline-block bg-green-500/10 text-green-500 text-xs font-bold px-2 py-1 rounded border border-green-500/30">Owned</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Past Rentals */}
                    {pastRentals.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center">
                                <CalendarDays className="mr-2" /> Rental History
                            </h3>
                            <div className="bg-[#181818] border border-neutral-800 rounded overflow-hidden">
                                <table className="w-full text-left text-sm text-gray-300">
                                    <thead className="bg-neutral-900 text-gray-400 uppercase font-medium">
                                        <tr>
                                            <th className="px-6 py-4">Title</th>
                                            <th className="px-6 py-4">Rented</th>
                                            <th className="px-6 py-4">Returned</th>
                                            <th className="px-6 py-4">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-800">
                                        {pastRentals.map(rental => (
                                            <tr key={rental.id} className="hover:bg-neutral-800/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-white">{rental.movieTitle}</td>
                                                <td className="px-6 py-4">{new Date(rental.rentalDate).toLocaleDateString()}</td>
                                                <td className="px-6 py-4">{new Date(rental.returnDate).toLocaleDateString()}</td>
                                                <td className="px-6 py-4">
                                                    <button 
                                                        onClick={() => setSelectedMovie(rental.movieId)}
                                                        className="text-red-600 hover:text-red-500 font-bold"
                                                    >
                                                        Leave Review
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Movie Catalog */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Available to Rent</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {movies.filter(m => m.available).map(movie => (
                                <MovieCard 
                                    key={movie.id} 
                                    movie={movie} 
                                    actionButton={
                                        <div className="flex space-x-2">
                                            <button 
                                                onClick={() => setSelectedMovie(movie.id)}
                                                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-bold py-2 rounded transition-colors"
                                            >
                                                Reviews
                                            </button>
                                            <button 
                                                onClick={() => rentMovie(movie.id)}
                                                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 rounded transition-colors"
                                            >
                                                Rent Now
                                            </button>
                                        </div>
                                    }
                                />
                            ))}
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'account' && (
                <div className="max-w-lg">
                    {/* Profile Info */}
                    <div className="bg-[#181818] border border-neutral-800 rounded-xl p-6 mb-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                            <User size={20} className="mr-2 text-red-600" /> Profile
                        </h3>
                        <div className="space-y-3">
                            <div>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Name</span>
                                <p className="text-white font-medium">{user?.name || 'User'}</p>
                            </div>
                            <div>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Email</span>
                                <p className="text-white font-medium">{user?.email || '—'}</p>
                            </div>
                            <div>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Role</span>
                                <p className="text-white font-medium">{user?.role === 'ROLE_ADMIN' ? 'Administrator' : 'Customer'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Change Password */}
                    <div className="bg-[#181818] border border-neutral-800 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                            <Lock size={20} className="mr-2 text-red-600" /> Change Password
                        </h3>

                        {pwToast && (
                            <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                pwToast.type === 'error' ? 'bg-red-600/20 border border-red-600/50 text-red-400' : 'bg-green-600/20 border border-green-600/50 text-green-400'
                            }`}>
                                {pwToast.type === 'error' ? '✕' : '✓'} {pwToast.message}
                            </div>
                        )}

                        <form onSubmit={handleChangePassword} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Current Password</label>
                                <div className="relative">
                                    <input
                                        type={showCurrent ? 'text' : 'password'}
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="w-full bg-[#333] rounded px-4 py-2.5 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors pr-10"
                                        required
                                    />
                                    <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                                        {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">New Password</label>
                                <div className="relative">
                                    <input
                                        type={showNew ? 'text' : 'password'}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full bg-[#333] rounded px-4 py-2.5 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors pr-10"
                                        required
                                        minLength={6}
                                    />
                                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                                        {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Confirm New Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`w-full bg-[#333] rounded px-4 py-2.5 text-white outline-none focus:bg-[#454545] border transition-colors ${
                                        confirmPassword && confirmPassword !== newPassword ? 'border-red-500' : 'border-transparent focus:border-neutral-500'
                                    }`}
                                    required
                                />
                                {confirmPassword && confirmPassword !== newPassword && (
                                    <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={pwLoading || !currentPassword || !newPassword || newPassword !== confirmPassword}
                                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2.5 rounded transition-colors"
                            >
                                {pwLoading ? 'Updating...' : 'Update Password'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Review Modal */}
            {selectedMovie && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-[#181818] rounded max-w-2xl w-full p-6 relative my-8 border border-neutral-800">
                        <button 
                            onClick={() => setSelectedMovie(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            ✕
                        </button>
                        <h2 className="text-2xl font-bold mb-4">{movies.find(m => m.id === selectedMovie)?.title} - Reviews</h2>
                        <ReviewSection movieId={selectedMovie} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
