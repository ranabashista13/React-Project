import React, { useState } from 'react';
import { Heart, SortAsc } from 'lucide-react';
import Navbar from '../components/Navbar';
import BookCard from '../components/Bookcard';

export default function Favorites({
  setCurrentPage,
  favorites,
  borrowedBooks,
  handleBorrowBook,
  toggleFavorite,
  handleLogout,
  userInfo,
}) {
  const [sortBy, setSortBy] = useState('title');

  const sortedFavorites = [...favorites].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'author') return a.author.localeCompare(b.author);
    if (sortBy === 'year') return b.publishYear - a.publishYear;
    return 0;
  });

  const borrowedFavs = favorites.filter((fav) =>
    borrowedBooks.some((b) => b.id === fav.id)
  );

  const availableFavs = favorites.filter((fav) =>
    !borrowedBooks.some((b) => b.id === fav.id)
  );

  return (
    <>
      <Navbar 
        isLoggedIn={true}
        currentPage="favorites"
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
        userInfo={userInfo}
        borrowedCount={borrowedBooks.length}
      />
      
      <div className="min-h-screen min-w-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <Heart size={40} className="text-red-600 mr-3" fill="currentColor" />
              <h1 className="text-5xl font-bold text-gray-900">My Favorites</h1>
            </div>
            <p className="text-lg text-gray-600">
              Your collection of {favorites.length} favorite book{favorites.length !== 1 ? 's' : ''}
            </p>
          </div>

          {favorites.length > 0 ? (
            <>
              {/* Summary Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Total Favorites</p>
                  <p className="text-3xl font-bold text-red-700">{favorites.length}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Already Borrowed</p>
                  <p className="text-3xl font-bold text-green-700">{borrowedFavs.length}</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Available to Borrow</p>
                  <p className="text-3xl font-bold text-blue-700">{availableFavs.length}</p>
                </div>
              </div>

              {/* Controls */}
              <div className="mb-8 p-6 bg-white rounded-lg shadow flex justify-between items-center flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-2">
                  <SortAsc size={20} className="text-gray-600" />
                  <label className="font-semibold text-gray-700">Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 bg-white"
                  >
                    <option value="title">Title (A-Z)</option>
                    <option value="author">Author (A-Z)</option>
                    <option value="year">Newest First</option>
                  </select>
                </div>
              </div>

              {/* Borrowed Favorites Section */}
              {borrowedFavs.length > 0 && (
                <div className="mb-12">
                  <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-4 mb-6">
                    <h2 className="text-xl font-bold text-green-700 flex items-center">
                      ✓ Currently Borrowed ({borrowedFavs.length})
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sortedFavorites
                      .filter((book) => borrowedFavs.some((b) => b.id === book.id))
                      .map((book) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          onBorrow={handleBorrowBook}
                          onFavorite={toggleFavorite}
                          isFavorited={true}
                        />
                      ))}
                  </div>
                </div>
              )}

              {/* Available Favorites Section */}
              {availableFavs.length > 0 && (
                <div>
                  <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4 mb-6">
                    <h2 className="text-xl font-bold text-blue-700 flex items-center">
                      📚 Ready to Borrow ({availableFavs.length})
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sortedFavorites
                      .filter((book) => availableFavs.some((b) => b.id === book.id))
                      .map((book) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          onBorrow={handleBorrowBook}
                          onFavorite={toggleFavorite}
                          isFavorited={true}
                        />
                      ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow">
              <div className="text-6xl mb-4">💔</div>
              <p className="text-2xl text-gray-600 mb-4 font-semibold">No Favorites Yet</p>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Start adding your favorite books by clicking the heart icon on any book card. Your favorite books will appear here!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentPage('books')}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md hover:shadow-lg"
                >
                  Browse Books
                </button>
                <button
                  onClick={() => setCurrentPage('home')}
                  className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold"
                >
                  Go to Home
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}