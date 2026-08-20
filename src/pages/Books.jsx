import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import BookCard from '../components/Bookcard';

export default function Books({
  setCurrentPage,
  books,
  borrowedBooks,
  favorites,
  handleBorrowBook,
  toggleFavorite,
  handleLogout,
  userInfo,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('title');

  // Get unique categories
  const categories = ['All', ...new Set(books.map((book) => book.category))];

  // Filter books based on search and category
  const filteredBooks = books
    .filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'author') return a.author.localeCompare(b.author);
      if (sortBy === 'year') return b.publishYear - a.publishYear;
      return 0;
    });

  return (
    <>
      <Navbar 
        isLoggedIn={true}
        currentPage="books"
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
        userInfo={userInfo}
        borrowedCount={borrowedBooks.length}
      />
      
      <div className="min-h-screen min-w-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">Browse Our Collection</h1>
            <p className="text-xl text-gray-600">
              Explore {books.length} books from various categories
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search books by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
              />
            </div>
          </div>

          {/* Filters Section */}
          <div className="mb-8 p-6 bg-white rounded-lg shadow border-l-4 border-green-600">
            <div className="flex items-center mb-4">
              <Filter size={20} className="text-green-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedCategory === category
                          ? 'bg-green-600 text-white shadow-md'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 bg-white"
                >
                  <option value="title">Title (A-Z)</option>
                  <option value="author">Author (A-Z)</option>
                  <option value="year">Newest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredBooks.length}</span> books
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="text-green-600 hover:text-green-700 font-semibold text-sm"
            >
              Clear Filters
            </button>
          </div>

          {/* Books Grid */}
          {filteredBooks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onBorrow={handleBorrowBook}
                  onFavorite={toggleFavorite}
                  isFavorited={favorites.some((b) => b.id === book.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg">
              <p className="text-2xl text-gray-600 mb-4">📚 No books found</p>
              <p className="text-gray-500 mb-6">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                View All Books
              </button>
            </div>
          )}

          {/* Category Info Cards */}
          {selectedCategory === 'All' && filteredBooks.length > 0 && (
            <div className="mt-16 pt-12 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Browse by Category</h2>
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {categories.slice(1).map((category) => {
                  const count = books.filter((b) => b.category === category).length;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="p-4 bg-white border border-gray-200 rounded-lg hover:border-green-600 hover:shadow-lg transition-all text-left"
                    >
                      <p className="font-semibold text-gray-900">{category}</p>
                      <p className="text-sm text-gray-600">{count} books</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}