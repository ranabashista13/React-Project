import React from 'react';
import { Heart } from 'lucide-react';

export default function BookCard({ 
  book, 
  onBorrow, 
  onFavorite, 
  isFavorited,
  showActions = true 
}) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow h-full w-full flex flex-col">
      {/* Book Cover */}
      <div className="bg-gradient-to-br from-green-100 to-blue-100 h-48 flex items-center justify-center text-7xl border-b-4 border-gray-200">
        {book.image}
      </div>

      {/* Book Info */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 hover:text-green-700">
          {book.title}
        </h3>
        <p className="text-gray-600 mb-1 text-sm">by {book.author}</p>
        <p className="text-gray-500 text-xs mb-4">Published: {book.publishYear}</p>

        <p className="text-gray-700 text-sm mb-4 flex-1 line-clamp-3">
          {book.description}
        </p>

        {/* Category and Availability */}
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
            {book.category}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 ${
              book.available
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${book.available ? 'bg-green-700' : 'bg-red-700'}`}></span>
            <span>{book.available ? 'Available' : 'Not Available'}</span>
          </span>
        </div>

        {/* Additional Info */}
        {book.copies && (
          <div className="text-xs text-gray-500 mb-4">
            {book.available ? `${book.copies} copy(ies) available` : 'Out of stock'}
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex gap-3 pt-4 border-t">
            <button
              onClick={() => onBorrow(book)}
              disabled={!book.available}
              className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                book.available
                  ? 'bg-green-600 text-white hover:bg-green-700 active:scale-95'
                  : 'bg-gray-300 text-gray-600 cursor-not-allowed'
              }`}
            >
              {book.available ? 'Borrow' : 'Not Available'}
            </button>
            <button
              onClick={() => onFavorite(book)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                isFavorited
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart 
                size={18} 
                fill={isFavorited ? 'currentColor' : 'none'} 
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}