import React from 'react';
import { Clock, AlertCircle, CheckCircle2, CalendarDays, X } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function MyBorrowed({
  setCurrentPage,
  borrowedBooks,
  handleReturnBook,
  handleLogout,
  userInfo,
}) {
  const calculateDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const sortedBooks = [...borrowedBooks].sort((a, b) => {
    const daysLeftA = calculateDaysLeft(a.dueDate);
    const daysLeftB = calculateDaysLeft(b.dueDate);
    return daysLeftA - daysLeftB;
  });

  const overdueBooks = sortedBooks.filter((book) => calculateDaysLeft(book.dueDate) < 0);
  const dueSoonBooks = sortedBooks.filter((book) => {
    const daysLeft = calculateDaysLeft(book.dueDate);
    return daysLeft >= 0 && daysLeft <= 3;
  });
  const okayBooks = sortedBooks.filter((book) => calculateDaysLeft(book.dueDate) > 3);

  return (
    <>
      <Navbar 
        isLoggedIn={true}
        currentPage="borrowed"
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
        userInfo={userInfo}
        borrowedCount={borrowedBooks.length}
      />
      
      <div className="min-h-screen min-w-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">My Borrowed Books</h1>
            <p className="text-lg text-gray-600">
              Track and manage your borrowed books easily
            </p>
          </div>

          {borrowedBooks.length > 0 ? (
            <>
              {/* Summary Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-600 mb-2">Total Borrowed</p>
                      <p className="text-3xl font-bold text-blue-700">{borrowedBooks.length}</p>
                    </div>
                    <CheckCircle2 size={32} className="text-blue-600 opacity-50" />
                  </div>
                </div>

                <div className={`p-6 rounded-lg border-l-4 ${dueSoonBooks.length > 0 ? 'bg-yellow-50 border-yellow-600' : 'bg-green-50 border-green-600'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-600 mb-2">Due Soon</p>
                      <p className={`text-3xl font-bold ${dueSoonBooks.length > 0 ? 'text-yellow-700' : 'text-green-700'}`}>
                        {dueSoonBooks.length}
                      </p>
                    </div>
                    <CalendarDays size={32} className={`${dueSoonBooks.length > 0 ? 'text-yellow-600' : 'text-green-600'} opacity-50`} />
                  </div>
                </div>

                <div className={`p-6 rounded-lg border-l-4 ${overdueBooks.length > 0 ? 'bg-red-50 border-red-600' : 'bg-green-50 border-green-600'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-600 mb-2">Overdue</p>
                      <p className={`text-3xl font-bold ${overdueBooks.length > 0 ? 'text-red-700' : 'text-green-700'}`}>
                        {overdueBooks.length}
                      </p>
                    </div>
                    <AlertCircle size={32} className={`${overdueBooks.length > 0 ? 'text-red-600' : 'text-green-600'} opacity-50`} />
                  </div>
                </div>
              </div>

              {/* Books by Status */}
              <div className="space-y-8">
                {/* Overdue Books */}
                {overdueBooks.length > 0 && (
                  <div>
                    <div className="flex items-center mb-4">
                      <AlertCircle size={24} className="text-red-600 mr-3" />
                      <h2 className="text-2xl font-bold text-red-700">Overdue Books ({overdueBooks.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {overdueBooks.map((book) => (
                        <BorrowedBookCard
                          key={book.id}
                          book={book}
                          daysLeft={calculateDaysLeft(book.dueDate)}
                          onReturn={handleReturnBook}
                          status="overdue"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Due Soon Books */}
                {dueSoonBooks.length > 0 && (
                  <div>
                    <div className="flex items-center mb-4">
                      <CalendarDays size={24} className="text-yellow-600 mr-3" />
                      <h2 className="text-2xl font-bold text-yellow-700">Due Soon ({dueSoonBooks.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {dueSoonBooks.map((book) => (
                        <BorrowedBookCard
                          key={book.id}
                          book={book}
                          daysLeft={calculateDaysLeft(book.dueDate)}
                          onReturn={handleReturnBook}
                          status="due-soon"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Okay Books */}
                {okayBooks.length > 0 && (
                  <div>
                    <div className="flex items-center mb-4">
                      <CheckCircle2 size={24} className="text-green-600 mr-3" />
                      <h2 className="text-2xl font-bold text-green-700">Books on Time ({okayBooks.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {okayBooks.map((book) => (
                        <BorrowedBookCard
                          key={book.id}
                          book={book}
                          daysLeft={calculateDaysLeft(book.dueDate)}
                          onReturn={handleReturnBook}
                          status="okay"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-2xl text-gray-600 mb-4 font-semibold">No Borrowed Books</p>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                You haven't borrowed any books yet. Start exploring our collection to find your next great read!
              </p>
              <button
                onClick={() => setCurrentPage('books')}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md hover:shadow-lg"
              >
                Browse Books
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// BorrowedBookCard Component
function BorrowedBookCard({ book, daysLeft, onReturn, status }) {
  const statusColor = {
    overdue: 'border-red-500 bg-red-50',
    'due-soon': 'border-yellow-500 bg-yellow-50',
    okay: 'border-green-500 bg-green-50',
  };

  const getStatusBadge = () => {
    if (daysLeft < 0) {
      return {
        icon: <AlertCircle size={18} className="text-red-600" />,
        text: `${Math.abs(daysLeft)} days overdue`,
        color: 'text-red-700 bg-red-100',
      };
    }
    if (daysLeft === 0) {
      return {
        icon: <AlertCircle size={18} className="text-orange-600" />,
        text: 'Due today',
        color: 'text-orange-700 bg-orange-100',
      };
    }
    if (daysLeft <= 3) {
      return {
        icon: <Clock size={18} className="text-yellow-600" />,
        text: `Due in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`,
        color: 'text-yellow-700 bg-yellow-100',
      };
    }
    return {
      icon: <CheckCircle2 size={18} className="text-green-600" />,
      text: `Due in ${daysLeft} days`,
      color: 'text-green-700 bg-green-100',
    };
  };

  const badge = getStatusBadge();

  return (
    <div className={`border-l-4 rounded-lg p-6 bg-white shadow hover:shadow-lg transition-shadow ${statusColor[status]}`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Book Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">{book.image}</div>
            <div className="flex-1 min-w-0">
              <h3 className="text-2xl font-bold text-gray-900 mb-1 line-clamp-2">
                {book.title}
              </h3>
              <p className="text-gray-600 mb-3">by {book.author}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <CalendarDays size={16} className="text-blue-600" />
                  <span>
                    Borrowed:{' '}
                    {new Date(book.borrowedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={16} className="text-blue-600" />
                  <span>
                    Due:{' '}
                    {new Date(book.dueDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status and Action */}
        <div className="flex flex-col items-end gap-4 w-full md:w-auto">
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-full font-semibold text-sm ${badge.color}`}>
            {badge.icon}
            <span>{badge.text}</span>
          </div>
          <button
            onClick={() => onReturn(book.id)}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center space-x-2 shadow hover:shadow-md w-full md:w-auto justify-center md:justify-start"
          >
            <X size={18} />
            <span>Return Book</span>
          </button>
        </div>
      </div>
    </div>
  );
}