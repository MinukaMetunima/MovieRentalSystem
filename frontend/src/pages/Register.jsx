import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        try {
            await register(name, email, password);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || 'Registration failed. Try again.');
        }
    };

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center bg-black">
            {/* Netflix-style Background Overlay */}
            <img
                src="https://assets.nflxext.com/ffe/siteui/vlv3/f869af6c-9c0d-454f-9d51-93026b5fe845/web/LK-en-20230501-popsignuptwoweeks-perspective_alpha_website_large.jpg"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
                alt="background"
            />

            <div className="relative z-10 w-full max-w-[450px] rounded-md bg-black/75 px-8 py-16 md:px-14">
                <h2 className="mb-8 text-3xl font-bold text-white">Sign Up</h2>

                {error && <div className="mb-4 rounded bg-[#e87c03] p-3 text-sm text-white">{error}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full rounded bg-[#333] px-5 py-3 text-white outline-none focus:bg-[#454545]"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full rounded bg-[#333] px-5 py-3 text-white outline-none focus:bg-[#454545]"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            className="w-full rounded bg-[#333] px-5 py-3 pr-12 text-white outline-none focus:bg-[#454545]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {password.length > 0 && password.length < 6 && (
                        <p className="text-xs text-red-500 -mt-2">Password must be at least 6 characters</p>
                    )}
                    <button
                        type="submit"
                        className="mt-4 rounded bg-red-600 py-3 font-bold text-white transition hover:bg-red-700"
                    >
                        Sign Up
                    </button>
                </form>

                <div className="mt-12 text-[#737373]">
                    Already have an account? <Link to="/login" className="text-white hover:underline">Sign in now.</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
