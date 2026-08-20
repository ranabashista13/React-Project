import React, { useState } from 'react';
import { User, Mail, Calendar, BookOpen, Heart, Settings, Bell, Lock } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Profile({
  setCurrentPage,
  userInfo,
  borrowedBooks,
  favorites,
  books,
  handleLogout,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);

  const memberDate = new Date();
  memberDate.setDate(memberDate.getDate() - 45); // Assume member for 45 days

  const memberSince = memberDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'activity', label: 'Activity', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <Navbar 
        isLoggedIn={true}
        currentPage="profile"
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
        userInfo={userInfo}
        borrowedCount={borrowedBooks.length}
      />
      
      <div className="min-h-screen min-w-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-t-lg p-8 text-white">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg">
                👤
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">{userInfo?.username}</h1>
                <p className="text-green-100">Member since {memberSince}</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white border-b border-gray-200">
            <div className="flex space-x-8 px-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-2 border-b-2 font-semibold transition-colors flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-green-600 text-green-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-b-lg shadow">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="p-8 space-y-8">
                {/* Account Information */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <User size={20} className="text-gray-600" />
                        <div>
                          <p className="text-sm font-semibold text-gray-600">Username</p>
                          <p className="text-lg text-gray-900">{userInfo?.username}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Mail size={20} className="text-gray-600" />
                        <div>
                          <p className="text-sm font-semibold text-gray-600">Email Address</p>
                          <p className="text-lg text-gray-900">{userInfo?.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Calendar size={20} className="text-gray-600" />
                        <div>
                          <p className="text-sm font-semibold text-gray-600">Member Since</p>
                          <p className="text-lg text-gray-900">{memberSince}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Statistics</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border-l-4 border-green-600">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-gray-600">Books Borrowed</p>
                        <BookOpen size={24} className="text-green-600 opacity-50" />
                      </div>
                      <p className="text-4xl font-bold text-green-700">{borrowedBooks.length}</p>
                      <p className="text-xs text-gray-600 mt-2">active books</p>
                    </div>

                    <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border-l-4 border-red-600">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-gray-600">Favorite Books</p>
                        <Heart size={24} className="text-red-600 opacity-50" />
                      </div>
                      <p className="text-4xl font-bold text-red-700">{favorites.length}</p>
                      <p className="text-xs text-gray-600 mt-2">saved</p>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-l-4 border-blue-600">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-gray-600">Available Books</p>
                        <BookOpen size={24} className="text-blue-600 opacity-50" />
                      </div>
                      <p className="text-4xl font-bold text-blue-700">{books.length}</p>
                      <p className="text-xs text-gray-600 mt-2">in collection</p>
                    </div>
                  </div>
                </div>

                {/* Reading Progress */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Reading Progress</h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Books Borrowed This Month</span>
                        <span className="text-sm font-semibold text-gray-600">{borrowedBooks.length}/12</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${Math.min((borrowedBooks.length / 12) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Favorites Collected</span>
                        <span className="text-sm font-semibold text-gray-600">{favorites.length}/50</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-red-600 h-2 rounded-full transition-all"
                          style={{ width: `${Math.min((favorites.length / 50) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>

                {borrowedBooks.length > 0 ? (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded mb-6">
                      <p className="text-blue-900 font-semibold">📚 Currently Borrowed</p>
                      <p className="text-blue-700 text-sm mt-1">You have {borrowedBooks.length} active book borrowing(s)</p>
                    </div>

                    {borrowedBooks.map((book) => (
                      <div key={book.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{book.image}</div>
                          <div>
                            <p className="font-semibold text-gray-900">{book.title}</p>
                            <p className="text-sm text-gray-600">by {book.author}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-600">
                            Due: {new Date(book.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-600">No recent activity</p>
                  </div>
                )}

                {favorites.length > 0 && (
                  <div className="mt-12">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">❤️ Favorite Books</h3>
                    <div className="space-y-2">
                      {favorites.slice(0, 5).map((book) => (
                        <div key={book.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                          <span className="text-2xl">{book.image}</span>
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 text-sm">{book.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="p-8 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Preferences</h2>
                  
                  <div className="space-y-4">
                    {/* Notifications */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Bell size={20} className="text-gray-600" />
                        <div>
                          <p className="font-semibold text-gray-900">Notifications</p>
                          <p className="text-sm text-gray-600">Get alerts for due dates and new releases</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setNotifications(!notifications)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          notifications ? 'bg-green-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            notifications ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        ></span>
                      </button>
                    </div>

                    {/* Email Updates */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Mail size={20} className="text-gray-600" />
                        <div>
                          <p className="font-semibold text-gray-900">Email Updates</p>
                          <p className="text-sm text-gray-600">Receive newsletter and book recommendations</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setEmailUpdates(!emailUpdates)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          emailUpdates ? 'bg-green-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            emailUpdates ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        ></span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Security</h2>
                  <button className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition w-full">
                    <Lock size={20} className="text-gray-600" />
                    <div className="text-left flex-1">
                      <p className="font-semibold text-gray-900">Change Password</p>
                      <p className="text-sm text-gray-600">Update your password regularly</p>
                    </div>
                    <span className="text-gray-400">→</span>
                  </button>
                </div>

                {/* Danger Zone */}
                <div className="border-t pt-8">
                  <h2 className="text-2xl font-bold text-red-600 mb-6">Danger Zone</h2>
                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                  >
                    Logout from Account
                  </button>
                  <p className="text-sm text-gray-600 mt-4">
                    You will be signed out and redirected to the login page.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}