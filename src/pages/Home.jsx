import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookCard from '../components/Bookcard';

export default function Home({
  setCurrentPage,
  userInfo,
  books,
  borrowedBooks,
  favorites,
  handleBorrowBook,
  toggleFavorite,
  handleLogout,
}) {
  return (
    <>
      <Navbar 
        isLoggedIn={true}
        currentPage="home"
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
        userInfo={userInfo}
        borrowedCount={borrowedBooks.length}
      />
      
      <div className="min-h-screen min-w-screen bg-gradient-to-br from-green-50 to-blue-50">
        {/* Hero Section */}
        <div className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl font-bold text-green-700 mb-4">
                  Welcome Back, {userInfo?.username}!
                </h1>
                <p className="text-xl text-gray-700 mb-8">
                  Discover thousands of books, manage your library, and track your reading journey with ease.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  From classic literature to contemporary works, explore our extensive collection of Nepali and international authors.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setCurrentPage('books')}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-lg hover:shadow-xl"
                  >
                    Browse Books
                  </button>
                  <button
                    onClick={() => setCurrentPage('borrowed')}
                    className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold"
                  >
                    My Books ({borrowedBooks.length})
                  </button>
                </div>
              </div>
              <div className="text-center">
                <div className="text-9xl animate-bounce mb-4">📚</div>
                <p className="text-gray-600 text-lg">Start exploring today!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-y border-gray-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Your Reading Statistics
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-l-4 border-green-600">
                <h3 className="text-5xl font-bold text-green-700 mb-3">
                  {books.length}
                </h3>
                <p className="text-gray-700 font-semibold text-lg">Books Available</p>
                <p className="text-gray-600 text-sm mt-2">in our collection</p>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-600">
                <h3 className="text-5xl font-bold text-blue-700 mb-3">
                  {borrowedBooks.length}
                </h3>
                <p className="text-gray-700 font-semibold text-lg">Books Borrowed</p>
                <p className="text-gray-600 text-sm mt-2">by you</p>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-l-4 border-purple-600">
                <h3 className="text-5xl font-bold text-purple-700 mb-3">
                  {favorites.length}
                </h3>
                <p className="text-gray-700 font-semibold text-lg">Favorite Books</p>
                <p className="text-gray-600 text-sm mt-2">marked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Books Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
                <p className="text-gray-600 mt-2">Handpicked selections to inspire your reading</p>
              </div>
              <button
                onClick={() => setCurrentPage('books')}
                className="text-green-600 hover:text-green-700 font-semibold text-sm"
              >
                View All →
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {books.slice(0, 3).map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onBorrow={handleBorrowBook}
                  onFavorite={toggleFavorite}
                  isFavorited={favorites.some((b) => b.id === book.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Quick Actions
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '📖', title: 'Browse Books', desc: 'Explore our full collection', action: 'books' },
                { icon: '❤️', title: 'My Favorites', desc: `${favorites.length} saved`, action: 'favorites' },
                { icon: '📋', title: 'Borrowed Books', desc: `${borrowedBooks.length} active`, action: 'borrowed' },
                { icon: '👤', title: 'My Profile', desc: 'View your account', action: 'profile' },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(item.action)}
                  className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-lg transition-all text-left group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-green-700">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Stay Updated with New Releases
            </h2>
            <p className="text-green-50 mb-8">
              Get notifications about new books added to our collection
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="bg-white text-green-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}