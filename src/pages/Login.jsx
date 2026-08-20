import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    onLogin(username, password);
  };

  const handleDemoLogin = () => {
    onLogin('user', 'pass');
  };

  return (
    <div
      className="min-h-screen w-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4"
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23059669" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      }}
    >
      <div className="w-full max-w-md">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 backdrop-blur-sm border border-white border-opacity-20">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="text-6xl mb-4">📚</div>
            <h1 className="text-4xl font-bold text-green-700 mb-2">LibraryHub</h1>
            <p className="text-gray-600 text-lg">Your Digital Library</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-start space-x-3">
                <span className="text-xl">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-semibold text-lg shadow-md hover:shadow-lg mt-6"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-600 font-medium">or</span>
            </div>
          </div>

          {/* Demo Login Button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full border-2 border-green-600 text-green-700 py-3 rounded-lg hover:bg-green-50 transition-all font-semibold flex items-center justify-center space-x-2"
          >
            <span>🎯</span>
            <span>Try Demo Account</span>
          </button>

          {/* Demo Credentials Info */}
          <div className="mt-8 p-5 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-xs text-blue-900 font-bold mb-3">DEMO CREDENTIALS</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-800">Username:</span>
                <code className="bg-blue-100 text-blue-900 px-3 py-1 rounded text-xs font-mono font-bold">
                  user
                </code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-800">Password:</span>
                <code className="bg-blue-100 text-blue-900 px-3 py-1 rounded text-xs font-mono font-bold">
                  pass
                </code>
              </div>
            </div>
            <p className="text-xs text-blue-700 mt-3 italic">
              💡 Click "Try Demo Account" or enter credentials above to explore!
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-gray-600 space-y-2">
            <p>© 2024 LibraryHub. All rights reserved.</p>
            <p className="text-gray-500">
              Your gateway to endless knowledge and entertainment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}