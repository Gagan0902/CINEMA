import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { user, logout, isAdult, toggleProfileType } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${searchQuery}`);
        }
    };


    return (
        <div className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center justify-between px-4 md:px-10 py-4">
                {/* Logo Area */}
                <div className="flex items-center space-x-8">
                    <Link to="/">
                        <h1 className="text-red-600 text-3xl font-bold cursor-pointer">CINEMA</h1>
                    </Link>

                    <ul className="hidden md:flex space-x-6 text-sm text-gray-300">
                        <li className="hover:text-white cursor-pointer transition"><Link to="/">Home</Link></li>
                        <li className="hover:text-white cursor-pointer transition"><Link to="/tv">TV Shows</Link></li>
                        <li className="hover:text-white cursor-pointer transition"><Link to="/movies">Movies</Link></li>
                        <li className="hover:text-white cursor-pointer transition"><Link to="/new">New & Popular</Link></li>
                        <li className="hover:text-white cursor-pointer transition"><Link to="/mylist">My List</Link></li>
                    </ul>
                </div>

                {/* Right Actions */}
                <div className="flex items-center space-x-6 text-white">
                    <form onSubmit={handleSearch} className="hidden sm:flex items-center bg-transparent border border-white/30 rounded-full px-2 py-1 focus-within:bg-black/50 focus-within:border-white transition-all">
                        <Search className="w-5 h-5 text-gray-300 ml-2" />
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            className="bg-transparent border-none text-white text-sm outline-none px-3 py-1 w-32 focus:w-60 transition-all duration-300 placeholder-gray-400"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>

                    {user ? (
                        <>
                            <div className="relative group cursor-pointer" onClick={toggleProfileType}>
                                <p className="text-sm hidden lg:block hover:text-gray-300 transition select-none">
                                    {isAdult ? 'Adult' : 'Children'}
                                </p>
                            </div>

                            <div className="relative">
                                <Bell
                                    className="w-6 h-6 hover:text-gray-300 cursor-pointer hidden sm:block"
                                    onClick={() => setShowNotifications(!showNotifications)}
                                />
                                {showNotifications && (
                                    <div className="absolute right-0 mt-2 w-64 bg-black/90 border border-gray-700 rounded shadow-xl py-2 z-50">
                                        <div className="px-4 py-2 border-b border-gray-700 text-sm font-bold text-gray-300">Notifications</div>
                                        <div className="px-4 py-3 hover:bg-gray-800 cursor-pointer transition">
                                            <p className="text-sm text-white">New Arrival: The Crown</p>
                                            <p className="text-xs text-gray-400">Season 5 is out now!</p>
                                        </div>
                                        <div className="px-4 py-3 hover:bg-gray-800 cursor-pointer transition">
                                            <p className="text-sm text-white">Suggestion: Inception</p>
                                            <p className="text-xs text-gray-400">Based on your recent watch.</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div
                                className="relative group"
                                onMouseEnter={() => setShowProfileMenu(true)}
                                onMouseLeave={() => setShowProfileMenu(false)}
                            >
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                                        alt="User"
                                        className="w-8 h-8 rounded-md object-cover"
                                    />
                                </div>

                                {showProfileMenu && (
                                    <div className="absolute right-0 top-8 pt-2 w-48 z-50">
                                        <div className="bg-black/90 border border-gray-700 rounded shadow-xl py-2">
                                            <div className="px-4 py-2 border-b border-gray-700">
                                                <p className="text-sm text-white font-bold truncate">{user?.user_metadata?.name || user?.email || 'User'}</p>
                                                <p className="text-xs text-gray-400 truncate">{user.email}</p>
                                                <p className="text-xs text-gray-500 truncate">{user?.user_metadata?.phone}</p>
                                            </div>
                                            <div className="py-1">
                                                <div className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-sm transition">Manage Profiles</div>
                                                <div className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-sm transition">Account</div>
                                                <div className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-sm transition">Help Center</div>
                                                <div
                                                    onClick={() => {
                                                        logout();
                                                        setShowProfileMenu(false);
                                                    }}
                                                    className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-sm transition border-t border-gray-700 mt-1"
                                                >
                                                    Sign out of Cinema
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <Link to="/login">
                            <button className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition font-medium text-sm">
                                Sign In
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
