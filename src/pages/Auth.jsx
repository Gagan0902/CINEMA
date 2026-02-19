import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Auth = () => {
    const { signUp, signIn, logout } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (isSignUp && !formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (isSignUp) {
            if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        }
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({}); // Clear previous errors

        if (validate()) {
            try {
                if (isSignUp) {
                    const { error } = await signUp(formData.email, formData.password, {
                        name: formData.name,
                        phone: formData.phone,
                    });
                    if (error) throw error;

                    // Sign-up successful
                    await logout(); // Ensure no auto-login to force manual sign-in
                    alert("Account created successfully! Please sign in."); // Simple feedback
                    setIsSignUp(false); // Switch to Sign In
                    setFormData(prev => ({ ...prev, password: '' })); // Clear password
                    // navigate('/') is purposefully omitted for sign up
                } else {
                    const { error } = await signIn(formData.email, formData.password);
                    if (error) throw error;
                    navigate('/'); // Only navigate on successful sign in
                }
            } catch (err) {
                setErrors({ ...errors, form: err.message });
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center"
            style={{
                backgroundImage: 'url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg")'
            }}
        >
            <div className="absolute inset-0 bg-black/60 z-0" />

            <div className="relative z-10 w-full max-w-md p-8 md:p-12 
                backdrop-blur-xl bg-black/40 border border-white/10 rounded-2xl shadow-2xl mx-4
                transition-all duration-300"
            >
                <h2 className="text-3xl font-bold text-white mb-8 text-center">
                    {isSignUp ? 'Sign Up' : 'Sign In'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {errors.form && <div className="p-3 bg-red-500/20 border border-red-500 rounded text-red-200 text-sm text-center">{errors.form}</div>}
                    {isSignUp && (
                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full p-4 bg-gray-800/50 text-white rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 placeholder-gray-400 transition-all`}
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                        </div>
                    )}

                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full p-4 bg-gray-800/50 text-white rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 placeholder-gray-400 transition-all`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                    </div>

                    {isSignUp && (
                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className={`w-full p-4 bg-gray-800/50 text-white rounded-lg border ${errors.phone ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 placeholder-gray-400 transition-all`}
                            />
                            {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
                        </div>
                    )}

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`w-full p-4 bg-gray-800/50 text-white rounded-lg border ${errors.password ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 placeholder-gray-400 transition-all`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-4 text-gray-400 hover:text-white"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                        {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition duration-300 transform active:scale-95 shadow-lg shadow-red-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Submitting...' : (isSignUp ? 'Sign Up' : 'Sign In')}
                    </button>
                </form>

                <div className="mt-6 text-gray-400 text-sm text-center">
                    {isSignUp ? 'Already have an account?' : 'New to Cinema?'}
                    <span
                        onClick={() => {
                            setIsSignUp(!isSignUp);
                            setErrors({});
                            setFormData({ name: '', email: '', phone: '', password: '' });
                        }}
                        className="text-white hover:underline cursor-pointer ml-2 font-medium"
                    >
                        {isSignUp ? 'Sign In now.' : 'Sign Up now.'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Auth;
