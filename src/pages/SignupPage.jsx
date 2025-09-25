import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { MessageCircle, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'agent',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Please fill in all fields', {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match', {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long', {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address', {
        position: "top-right",
        autoClose: 3000,
      });
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock registration and auto-login
      dispatch(login({ 
        user: { 
          name: formData.name,
          email: formData.email 
        },
        role: formData.role 
      }));
      
      toast.success(`Account created successfully! Welcome ${formData.name}`, {
        position: "top-right",
        autoClose: 2000,
      });
      
      // Navigate after success message
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      toast.error('Signup failed. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-green-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-green-500 p-4 rounded-2xl shadow-2xl">
            <MessageCircle className="h-16 w-16 text-white" />
          </div>
        </div>
        <h2 className="mt-8 text-center text-4xl font-bold text-white">
          Create Your Account
        </h2>
        <p className="mt-2 text-center text-lg text-green-200">
          Join us today and get started
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-gray-800 py-10 px-8 shadow-2xl rounded-3xl border border-green-500/20">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-xl font-semibold text-green-300 mb-3">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="text-lg mt-1 block w-full bg-gray-700 border-2 border-green-500/30 rounded-xl shadow-sm py-4 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300"
                value={formData.name}
                onChange={handleChange}
                disabled={isLoading}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xl font-semibold text-green-300 mb-3">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="text-lg mt-1 block w-full bg-gray-700 border-2 border-green-500/30 rounded-xl shadow-sm py-4 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xl font-semibold text-green-300 mb-3">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className="text-lg mt-1 block w-full bg-gray-700 border-2 border-green-500/30 rounded-xl shadow-sm py-4 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300 pr-12"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-300 hover:text-green-500 transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xl font-semibold text-green-300 mb-3">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  className="text-lg mt-1 block w-full bg-gray-700 border-2 border-green-500/30 rounded-xl shadow-sm py-4 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300 pr-12"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-300 hover:text-green-500 transition-colors duration-200"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xl font-semibold text-green-300 mb-3">Sign up as:</label>
              <div className="mt-4 space-y-4">
                <label className="flex items-center space-x-4 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="radio"
                      name="role"
                      value="agent"
                      checked={formData.role === 'agent'}
                      onChange={handleChange}
                      className="sr-only"
                      disabled={isLoading}
                    />
                    <div className={`w-7 h-7 border-2 rounded-full flex items-center justify-center transition-all duration-300 ${
                      formData.role === 'agent' 
                        ? 'border-green-500 bg-green-500' 
                        : 'border-green-400 group-hover:border-green-500'
                    }`}>
                      {formData.role === 'agent' && (
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                  <span className="text-lg text-white group-hover:text-green-300 transition-colors duration-200">Agent/Business</span>
                </label>
                <label className="flex items-center space-x-4 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="radio"
                      name="role"
                      value="client"
                      checked={formData.role === 'client'}
                      onChange={handleChange}
                      className="sr-only"
                      disabled={isLoading}
                    />
                    <div className={`w-7 h-7 border-2 rounded-full flex items-center justify-center transition-all duration-300 ${
                      formData.role === 'client' 
                        ? 'border-green-500 bg-green-500' 
                        : 'border-green-400 group-hover:border-green-500'
                    }`}>
                      {formData.role === 'client' && (
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                  <span className="text-lg text-white group-hover:text-green-300 transition-colors duration-200">Client/Customer</span>
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center items-center py-5 px-6 border border-transparent rounded-xl shadow-sm text-xl font-bold text-white transition-all duration-300 ${
                  isLoading 
                    ? 'bg-gray-600 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transform hover:scale-105 focus:ring-4 focus:ring-green-500/50'
                } focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-gray-800`}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-3">
                    <svg className="animate-spin h-7 w-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-lg">Creating Account...</span>
                  </div>
                ) : (
                  <span className="text-lg">Sign Up</span>
                )}
              </button>
            </div>

            <div className="text-center pt-4">
              <Link 
                to="/login" 
                className="text-xl font-semibold text-green-400 hover:text-green-300 transition-colors duration-200 inline-flex items-center space-x-2"
                onClick={(e) => {
                  if (isLoading) {
                    e.preventDefault();
                    toast.info('Please wait while we process your signup', {
                      position: "top-right",
                      autoClose: 2000,
                    });
                  }
                }}
              >
                <span>Already have an account?</span>
                <span className="underline">Sign in</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;