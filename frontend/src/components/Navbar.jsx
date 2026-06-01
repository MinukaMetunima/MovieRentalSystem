import { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { movieService, tvSeriesService } from '../services/api';
import { Film, LogOut, Search, Bell, User as UserIcon, ShoppingCart, X, Tv } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useCart();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [allContent, setAllContent] = useState([]);
    const searchRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Load all content for search
    useEffect(() => {
        const loadContent = async () => {
            try {
                const [movies, tvSeries] = await Promise.all([
                    movieService.getAllMovies(),
                    tvSeriesService.getAllTvSeries()
                ]);
                const combined = [
                    ...movies.map(m => ({ ...m, contentType: 'movie', link: `/movie/${m.id}` })),
                    ...tvSeries.map(s => ({ ...s, contentType: 'tv', link: `/tv-series/${s.id}` }))
                ];
                setAllContent(combined);
            } catch (err) {
                console.error('Failed to load search content:', err);
            }
        };
        loadContent();
    }, []);

    // Filter results on query change
    useEffect(() => {
        if (searchQuery.trim() === '') {
            setSearchResults([]);
            return;
        }
        const q = searchQuery.toLowerCase();
        const results = allContent.filter(item =>
            item.title.toLowerCase().includes(q) ||
            item.genre?.toLowerCase().includes(q) ||
            item.description?.toLowerCase().includes(q)
        ).slice(0, 8);
        setSearchResults(results);
    }, [searchQuery, allContent]);

    // Close search on click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setSearchOpen(false);
                setSearchQuery('');
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focus input when search opens
    useEffect(() => {
        if (searchOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [searchOpen]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleResultClick = (link) => {
        setSearchOpen(false);
        setSearchQuery('');
        navigate(link);
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="px-4 md:px-12 lg:px-24 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-8">
                    <Link to="/" className="text-2xl font-bold text-red-600 tracking-tighter">
                        NETRENTAL
                    </Link>
                    
                    <div className="hidden md:flex items-center space-x-5 text-sm font-medium">
                        <Link to="/" className="text-white">Home</Link>
                        <Link to="/tv-shows" className="text-gray-300 hover:text-gray-400 transition-colors">TV Shows</Link>
                        <Link to="/movies" className="text-gray-300 hover:text-gray-400 transition-colors">Movies</Link>
                        {user && <Link to="/dashboard" className="text-gray-300 hover:text-gray-400 transition-colors">My List</Link>}
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    {/* Search */}
                    <div ref={searchRef} className="relative">
                        {searchOpen ? (
                            <div className="flex items-center bg-black/90 border border-neutral-600 rounded overflow-hidden">
                                <Search className="text-white ml-3" size={18} />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Search movies, TV series..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-transparent text-white text-sm px-3 py-2 w-56 md:w-72 outline-none placeholder-gray-500"
                                />
                                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-gray-400 hover:text-white px-2 transition-colors">
                                    <X size={16} />
                                </button>
                            </div>
                        ) : (
                            <Search className="text-white cursor-pointer hover:text-gray-300 transition-colors" size={20} onClick={() => setSearchOpen(true)} />
                        )}

                        {/* Search Results Dropdown */}
                        {searchOpen && searchResults.length > 0 && (
                            <div className="absolute top-12 right-0 w-80 md:w-96 bg-[#1a1a1a] border border-neutral-700 rounded-lg shadow-2xl overflow-hidden max-h-[70vh] overflow-y-auto">
                                {searchResults.map(item => (
                                    <button
                                        key={`${item.contentType}-${item.id}`}
                                        onClick={() => handleResultClick(item.link)}
                                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-800 transition-colors text-left border-b border-neutral-800 last:border-0"
                                    >
                                        <img
                                            src={item.imageUrl || `https://placehold.co/60x90/1a1a1a/e50914?text=${encodeURIComponent(item.title)}`}
                                            alt={item.title}
                                            className="w-10 h-14 object-cover rounded shadow"
                                            onError={(e) => { e.target.src = `https://placehold.co/60x90/1a1a1a/e50914?text=${encodeURIComponent(item.title)}`; }}
                                        />
                                        <div className="flex-1 min-w-0">
                                            <div className="text-white font-medium text-sm truncate">{item.title}</div>
                                            <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                                                {item.contentType === 'tv' ? (
                                                    <span className="flex items-center gap-1 text-purple-400"><Tv size={10} /> TV Series</span>
                                                ) : (
                                                    <span className="flex items-center gap-1 text-blue-400"><Film size={10} /> Movie</span>
                                                )}
                                                <span>•</span>
                                                <span>{item.genre}</span>
                                                <span>•</span>
                                                <span>{item.releaseYear}</span>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* No results */}
                        {searchOpen && searchQuery.trim() !== '' && searchResults.length === 0 && (
                            <div className="absolute top-12 right-0 w-80 md:w-96 bg-[#1a1a1a] border border-neutral-700 rounded-lg shadow-2xl p-6 text-center">
                                <p className="text-gray-400 text-sm">No results found for "<span className="text-white">{searchQuery}</span>"</p>
                            </div>
                        )}
                    </div>
                    
                    <Link to="/cart" className="relative group">
                        <ShoppingCart className="text-white cursor-pointer group-hover:text-gray-300 transition-colors" size={20} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>

                    <Bell className="text-white cursor-pointer hidden sm:block" size={20} />
                    
                    {user ? (
                        <div className="flex items-center space-x-4 group relative">
                            <div className="flex items-center space-x-2 cursor-pointer">
                                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
                                    {user.name.charAt(0)}
                                </div>
                            </div>
                            <div className="absolute right-0 top-10 w-48 bg-black/90 border border-gray-800 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 flex flex-col">
                                {user.role === 'ROLE_ADMIN' && (
                                    <Link to="/admin" className="text-sm text-gray-300 hover:text-white hover:underline p-2">Admin Panel</Link>
                                )}
                                <Link to="/dashboard" className="text-sm text-gray-300 hover:text-white hover:underline p-2 border-b border-gray-700">Account</Link>
                                <button 
                                    onClick={handleLogout}
                                    className="text-sm text-left text-gray-300 hover:text-white hover:underline p-2 mt-1"
                                >
                                    Sign out of NetRental
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded font-medium transition-colors text-sm">
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
