import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit, Trash2, Film, Tv, Users } from 'lucide-react';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('movies');
    const [movies, setMovies] = useState([]);
    const [tvSeries, setTvSeries] = useState([]);
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ movieBuyers: {}, movieRenters: {}, tvBuyers: {}, tvRenters: {} });
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [toast, setToast] = useState(null); // { message, type: 'success' | 'error' }

    const defaultMovieForm = {
        id: null, title: '', genre: '', releaseYear: '', available: true,
        imageUrl: '', backgroundUrl: '', description: '', price: '', rentalPrice: ''
    };

    const defaultTvForm = {
        id: null, title: '', genre: '', releaseYear: '', seasons: '', available: true,
        imageUrl: '', backgroundUrl: '', description: '', price: '', rentalPrice: ''
    };

    const [formData, setFormData] = useState(defaultMovieForm);

    const fetchMovies = async () => {
        try {
            const res = await api.get('/movies');
            setMovies(res.data);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    };

    const fetchTvSeries = async () => {
        try {
            const res = await api.get('/tv-series');
            setTvSeries(res.data);
        } catch (error) {
            console.error('Error fetching TV series:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (error) {
            console.error('Error fetching users:', error);
            if (error.response?.status === 403 || error.response?.status === 401) {
                showToast('Session expired or not authorized. Please log in again as admin.', 'error');
            } else {
                showToast('Failed to load users: ' + (error.response?.data?.message || error.message), 'error');
            }
        }
    };

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/stats/rentals');
            setStats(res.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            await Promise.all([fetchMovies(), fetchTvSeries(), fetchUsers(), fetchStats()]);
            setLoading(false);
        };
        loadData();
    }, []);

    const handleTabSwitch = (tab) => {
        setActiveTab(tab);
        resetForm();
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = activeTab === 'movies' ? '/movies' : '/tv-series';
        try {
            const payload = {
                ...formData,
                releaseYear: parseInt(formData.releaseYear),
                price: parseFloat(formData.price) || 9.99,
                rentalPrice: parseFloat(formData.rentalPrice) || 3.99,
                ...(activeTab === 'tv-series' && { seasons: parseInt(formData.seasons) || 1 })
            };

            if (isEditing) {
                await api.put(`${endpoint}/${formData.id}`, payload);
                showToast(`${activeTab === 'movies' ? 'Movie' : 'TV Series'} updated successfully!`);
            } else {
                await api.post(endpoint, payload);
                showToast(`${activeTab === 'movies' ? 'Movie' : 'TV Series'} added successfully!`);
            }
            activeTab === 'movies' ? fetchMovies() : fetchTvSeries();
            resetForm();
        } catch (error) {
            console.error('Error saving:', error);
            showToast('Error saving: ' + (error.response?.data?.message || error.response?.status || error.message), 'error');
        }
    };

    const handleDelete = async (id) => {
        const endpoint = activeTab === 'movies' ? '/movies' : '/tv-series';
        const label = activeTab === 'movies' ? 'movie' : 'TV series';
        if (window.confirm(`Are you sure you want to delete this ${label}?`)) {
            try {
                await api.delete(`${endpoint}/${id}`);
                activeTab === 'movies' ? fetchMovies() : fetchTvSeries();
                showToast(`${label} deleted successfully!`);
            } catch (error) {
                showToast(`Error deleting ${label}`, 'error');
            }
        }
    };

    const handleEdit = (item) => {
        setFormData({
            id: item.id,
            title: item.title || '',
            genre: item.genre || '',
            releaseYear: item.releaseYear || '',
            seasons: item.seasons || '',
            available: item.available,
            imageUrl: item.imageUrl || '',
            backgroundUrl: item.backgroundUrl || '',
            description: item.description || '',
            price: item.price || '',
            rentalPrice: item.rentalPrice || ''
        });
        setIsEditing(true);
    };

    const resetForm = () => {
        setFormData(activeTab === 'movies' ? defaultMovieForm : defaultTvForm);
        setIsEditing(false);
    };

    const currentItems = activeTab === 'movies' ? movies : tvSeries;
    const itemLabel = activeTab === 'movies' ? 'Movie' : 'TV Series';

    if (loading) return <div className="text-center py-20 text-white">Loading admin panel...</div>;

    return (
        <div className="pt-24 px-4 md:px-12 lg:px-24 pb-12">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Admin Panel</h2>
                <p className="text-gray-400">Manage your movie and TV series catalog.</p>
            </div>

            {/* Toast Notification */}
            {toast && (
                <div className={`fixed top-20 right-6 z-50 px-6 py-3 rounded-lg shadow-2xl font-medium text-sm flex items-center gap-2 animate-fade-in transition-all ${
                    toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
                }`}>
                    {toast.type === 'error' ? '✕' : '✓'} {toast.message}
                </div>
            )}

            {/* Tab Switcher */}
            <div className="flex gap-2 mb-8">
                <button
                    onClick={() => handleTabSwitch('movies')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all ${
                        activeTab === 'movies'
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                            : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a] hover:text-white'
                    }`}
                >
                    <Film size={18} />
                    Movies
                    <span className="bg-black/30 px-2 py-0.5 rounded-full text-xs">{movies.length}</span>
                </button>
                <button
                    onClick={() => handleTabSwitch('tv-series')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all ${
                        activeTab === 'tv-series'
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                            : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a] hover:text-white'
                    }`}
                >
                    <Tv size={18} />
                    TV Series
                    <span className="bg-black/30 px-2 py-0.5 rounded-full text-xs">{tvSeries.length}</span>
                </button>
                <button
                    onClick={() => handleTabSwitch('users')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all ${
                        activeTab === 'users'
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                            : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a] hover:text-white'
                    }`}
                >
                    <Users size={18} />
                    Accounts
                    <span className="bg-black/30 px-2 py-0.5 rounded-full text-xs">{users.length}</span>
                </button>
            </div>

            {activeTab !== 'users' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-1">
                    <div className="bg-[#181818] p-6 rounded-xl border border-neutral-800">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                            {isEditing ? <Edit className="mr-2 text-red-600" /> : <Plus className="mr-2 text-red-600" />}
                            {isEditing ? `Edit ${itemLabel}` : `Add New ${itemLabel}`}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                                <input type="text" name="title"
                                    className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                    value={formData.title} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Genre</label>
                                <input type="text" name="genre"
                                    className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                    value={formData.genre} onChange={handleChange} required />
                            </div>
                            <div className={`grid ${activeTab === 'tv-series' ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Release Year</label>
                                    <input type="number" name="releaseYear"
                                        className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                        value={formData.releaseYear} onChange={handleChange} required />
                                </div>
                                {activeTab === 'tv-series' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Seasons</label>
                                        <input type="number" name="seasons" min="1"
                                            className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                            value={formData.seasons} onChange={handleChange} required />
                                    </div>
                                )}
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Buy Price ($)</label>
                                    <input type="number" step="0.01" name="price" placeholder="9.99"
                                        className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                        value={formData.price} onChange={handleChange} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Rent Price ($)</label>
                                    <input type="number" step="0.01" name="rentalPrice" placeholder="3.99"
                                        className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                        value={formData.rentalPrice} onChange={handleChange} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Poster URL</label>
                                <input type="url" name="imageUrl" placeholder="Leave blank for auto-generated"
                                    className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                    value={formData.imageUrl} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Background URL</label>
                                <input type="url" name="backgroundUrl" placeholder="Leave blank for auto-generated"
                                    className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors"
                                    value={formData.backgroundUrl} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                <textarea name="description" rows="3"
                                    className="w-full bg-[#333] rounded px-4 py-2 text-white outline-none focus:bg-[#454545] border border-transparent focus:border-neutral-500 transition-colors resize-none"
                                    value={formData.description} onChange={handleChange} />
                            </div>
                            <div className="flex items-center">
                                <input type="checkbox" name="available" id="available"
                                    className="h-4 w-4 rounded border-neutral-600 text-red-600 focus:ring-red-600 bg-[#333]"
                                    checked={formData.available} onChange={handleChange} />
                                <label htmlFor="available" className="ml-2 block text-sm text-gray-300">Available for rent</label>
                            </div>
                            <div className="flex space-x-2 pt-2">
                                <button type="submit"
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded transition-colors">
                                    {isEditing ? 'Update' : `Add ${itemLabel}`}
                                </button>
                                {isEditing && (
                                    <button type="button" onClick={resetForm}
                                        className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white font-bold py-2 rounded transition-colors">
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* Table */}
                <div className="lg:col-span-2">
                    <div className="bg-[#181818] border border-neutral-800 rounded-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-300">
                                <thead className="bg-neutral-900 text-gray-400 uppercase font-medium">
                                    <tr>
                                        <th className="px-6 py-4">Title</th>
                                        <th className="px-6 py-4">Genre</th>
                                        <th className="px-6 py-4">Year</th>
                                        {activeTab === 'tv-series' && <th className="px-6 py-4">Seasons</th>}
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4">Buyers</th>
                                        <th className="px-6 py-4">Renters</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-800">
                                    {currentItems.map(item => (
                                        <tr key={item.id} className="hover:bg-neutral-800/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-white">
                                                <div className="flex items-center gap-3">
                                                    {item.imageUrl && (
                                                        <img src={item.imageUrl} alt={item.title}
                                                            className="w-8 h-12 object-cover rounded shadow"
                                                            onError={(e) => { e.target.style.display = 'none'; }} />
                                                    )}
                                                    {item.title}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{item.genre}</td>
                                            <td className="px-6 py-4">{item.releaseYear}</td>
                                            {activeTab === 'tv-series' && <td className="px-6 py-4">{item.seasons}</td>}
                                            <td className="px-6 py-4">${item.price?.toFixed(2) || '0.00'}</td>
                                            <td className="px-6 py-4">
                                                <span className="bg-green-500/10 text-green-500 border border-green-500/30 px-2 py-1 rounded text-xs font-bold">
                                                    {(activeTab === 'movies' ? stats.movieBuyers?.[item.id] : stats.tvBuyers?.[item.id]) || 0}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="bg-blue-500/10 text-blue-500 border border-blue-500/30 px-2 py-1 rounded text-xs font-bold">
                                                    {(activeTab === 'movies' ? stats.movieRenters?.[item.id] : stats.tvRenters?.[item.id]) || 0}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end space-x-3">
                                                    <button onClick={() => handleEdit(item)}
                                                        className="text-gray-400 hover:text-white transition-colors" title="Edit">
                                                        <Edit size={18} />
                                                    </button>
                                                    <button onClick={() => handleDelete(item.id)}
                                                        className="text-red-600 hover:text-red-500 transition-colors" title="Delete">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {currentItems.length === 0 && (
                                        <tr>
                                            <td colSpan={activeTab === 'tv-series' ? 8 : 7} className="px-6 py-8 text-center text-gray-500">
                                                No {activeTab === 'movies' ? 'movies' : 'TV series'} found. Add one!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
                <div className="bg-[#181818] border border-neutral-800 rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-neutral-800">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Users size={20} className="text-red-600" /> Registered Accounts
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{users.length} total users</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-neutral-900 text-gray-400 uppercase font-medium">
                                <tr>
                                    <th className="px-6 py-4">#</th>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-800">
                                {users.map((u, index) => (
                                    <tr key={u.id} className={`transition-colors ${u.active === false ? 'opacity-50' : 'hover:bg-neutral-800/50'}`}>
                                        <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                                        <td className="px-6 py-4 font-medium text-white">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded flex items-center justify-center text-white font-bold text-sm ${u.role === 'ADMIN' ? 'bg-red-600' : u.active === false ? 'bg-gray-600' : 'bg-blue-600'}`}>
                                                    {u.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span className={u.active === false ? 'line-through text-gray-500' : ''}>{u.name}</span>
                                            </div>
                                        </td>
                                        <td className={`px-6 py-4 ${u.active === false ? 'line-through text-gray-600' : ''}`}>{u.email}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                    u.role === 'ADMIN' 
                                                        ? 'bg-red-500/10 text-red-500 border border-red-500/30' 
                                                        : 'bg-blue-500/10 text-blue-500 border border-blue-500/30'
                                                }`}>
                                                    {u.role}
                                                </span>
                                                {u.active === false && (
                                                    <span className="px-2 py-1 rounded text-xs font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/30">
                                                        Disabled
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {u.role === 'ADMIN' ? (
                                                <span className="text-xs text-gray-600">Protected</span>
                                            ) : u.active === false ? (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={async () => {
                                                            try {
                                                                await api.put(`/admin/users/${u.id}/enable`);
                                                                showToast(`Account "${u.name}" enabled.`);
                                                                fetchUsers();
                                                            } catch (err) {
                                                                showToast(err.response?.data || 'Failed to enable user.', 'error');
                                                            }
                                                        }}
                                                        className="bg-green-600/20 text-green-500 border border-green-600/40 hover:bg-green-600/40 px-3 py-1 rounded text-xs font-bold transition-colors"
                                                    >
                                                        Enable
                                                    </button>
                                                    <button
                                                        onClick={async () => {
                                                            if (window.confirm(`Permanently delete "${u.name}" (${u.email})? This will remove all their data and cannot be undone.`)) {
                                                                try {
                                                                    await api.delete(`/admin/users/${u.id}/permanent`);
                                                                    showToast(`Account "${u.name}" permanently deleted.`);
                                                                    fetchUsers();
                                                                } catch (err) {
                                                                    showToast(err.response?.data || 'Failed to delete user.', 'error');
                                                                }
                                                            }
                                                        }}
                                                        className="text-red-600 hover:text-red-500 transition-colors"
                                                        title="Permanently remove"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={async () => {
                                                        if (window.confirm(`Remove account "${u.name}" (${u.email})? The user will be notified.`)) {
                                                            try {
                                                                await api.delete(`/admin/users/${u.id}`);
                                                                showToast(`Account "${u.name}" disabled.`);
                                                                fetchUsers();
                                                            } catch (err) {
                                                                showToast(err.response?.data || 'Failed to delete user.', 'error');
                                                            }
                                                        }
                                                    }}
                                                    className="text-red-600 hover:text-red-500 transition-colors"
                                                    title="Remove account"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;
