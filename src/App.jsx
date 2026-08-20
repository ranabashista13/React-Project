import React, { useState, useEffect } from 'react';

// Import all pages and components
import Login from './pages/Login';
import Home from './pages/Home';
import Books from './pages/Books';
import MyBorrowed from './pages/MyBorrowed';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [books, setBooks] = useState([]);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Simulated book database
  const allBooks = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0-7432-7356-5',
      category: 'Fiction',
      available: true,
      copies: 3,
      image: '📚',
      description: 'A classic American novel about wealth and love.',
      publishYear: 1925,
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '978-0-06-112008-4',
      category: 'Fiction',
      available: true,
      copies: 2,
      image: '📖',
      description: 'A gripping tale of racial injustice and childhood innocence.',
      publishYear: 1960,
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      isbn: '978-0-452-26423-9',
      category: 'Dystopian',
      available: true,
      copies: 4,
      image: '📕',
      description: 'A dystopian masterpiece about totalitarianism.',
      publishYear: 1949,
    },
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      isbn: '978-0-14-143951-8',
      category: 'Romance',
      available: false,
      copies: 0,
      image: '📗',
      description: 'A romantic novel of manners and marriage.',
      publishYear: 1813,
    },
    {
      id: 5,
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      isbn: '978-0-316-76948-0',
      category: 'Fiction',
      available: true,
      copies: 2,
      image: '📙',
      description: 'Coming-of-age story set in New York City.',
      publishYear: 1951,
    },
    {
      id: 6,
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      isbn: '978-0-06-231609-7',
      category: 'Non-Fiction',
      available: true,
      copies: 3,
      image: '📔',
      description: 'A brief history of humankind.',
      publishYear: 2011,
    },
    {
      id: 7,
      title: 'Muna Madan',
      author: 'Laxmi Prasad Devkota',
      isbn: '978-9937-0-3455-1',
      category: 'Fiction',
      available: true,
      copies: 4,
      image: '📕',
      description: 'Classic Nepali poem about love, family, and sacrifice during the Great War.',
      publishYear: 1936,
    },
    {
      id: 8,
      title: 'Amar Gan',
      author: 'Laxmi Prasad Devkota',
      isbn: '978-9937-0-3456-8',
      category: 'Poetry',
      available: true,
      copies: 3,
      image: '📗',
      description: 'A collection of beautiful poems celebrating love and nature.',
      publishYear: 1945,
    },
    {
      id: 9,
      title: 'Badal Sarof',
      author: 'Govardhan Path',
      isbn: '978-9937-0-3457-5',
      category: 'Fiction',
      available: true,
      copies: 2,
      image: '📘',
      description: 'A novel depicting the life and struggles of common people.',
      publishYear: 1947,
    },
    {
      id: 10,
      title: 'Sharada',
      author: 'Parijat',
      isbn: '978-9937-0-3458-2',
      category: 'Fiction',
      available: true,
      copies: 3,
      image: '📙',
      description: 'A powerful novel about a woman navigating love and society.',
      publishYear: 1966,
    },
    {
      id: 11,
      title: 'Kusume Kumari',
      author: 'Parijat',
      isbn: '978-9937-0-3459-9',
      category: 'Fiction',
      available: false,
      copies: 0,
      image: '📕',
      description: 'A novel exploring themes of identity and independence.',
      publishYear: 1963,
    },
    {
      id: 12,
      title: 'Manjushree',
      author: 'Parijat',
      isbn: '978-9937-0-3460-5',
      category: 'Fiction',
      available: true,
      copies: 2,
      image: '📗',
      description: 'A complex narrative about relationships and personal growth.',
      publishYear: 1966,
    },
    {
      id: 13,
      title: 'Setho',
      author: 'Nepali Classics',
      isbn: '978-9937-0-3461-2',
      category: 'Fiction',
      available: true,
      copies: 4,
      image: '📘',
      description: 'Traditional Nepali folk tale with timeless wisdom.',
      publishYear: 1952,
    },
    {
      id: 14,
      title: 'Jhulanan',
      author: 'Dharanidhar Koirala',
      isbn: '978-9937-0-3462-9',
      category: 'Poetry',
      available: true,
      copies: 2,
      image: '📙',
      description: 'Collection of romantic and philosophical poems.',
      publishYear: 1960,
    },
    {
      id: 15,
      title: 'Matribhumi Ko Chhora',
      author: 'Parijat',
      isbn: '978-9937-0-3463-6',
      category: 'Fiction',
      available: true,
      copies: 3,
      image: '📕',
      description: 'Story of a son\'s relationship with his motherland.',
      publishYear: 1964,
    },
    {
      id: 16,
      title: 'Nirmaya',
      author: 'Bishnu Prasad Bidyarthi',
      isbn: '978-9937-0-3464-3',
      category: 'Drama',
      available: true,
      copies: 2,
      image: '📗',
      description: 'A dramatic play exploring moral dilemmas.',
      publishYear: 1957,
    },
    {
      id: 17,
      title: 'Sitaram',
      author: 'Bishnu Prasad Bidyarthi',
      isbn: '978-9937-0-3465-0',
      category: 'Drama',
      available: true,
      copies: 3,
      image: '📘',
      description: 'Historical drama set in Nepal with political undertones.',
      publishYear: 1952,
    },
    {
      id: 18,
      title: 'Nepal Ko Samajik Itihas',
      author: 'Dhruba Chandra Gautam',
      isbn: '978-9937-0-3466-7',
      category: 'Non-Fiction',
      available: true,
      copies: 2,
      image: '📙',
      description: 'Comprehensive history of Nepali society and its evolution.',
      publishYear: 1985,
    },
    {
      id: 19,
      title: 'Nepalese Culture and Traditions',
      author: 'Prem Kumar Subedi',
      isbn: '978-9937-0-3467-4',
      category: 'Non-Fiction',
      available: true,
      copies: 4,
      image: '📕',
      description: 'Detailed exploration of Nepali culture, customs, and traditions.',
      publishYear: 1992,
    },
    {
      id: 20,
      title: 'Shristi Ra Manav',
      author: 'Kedar Prasad Koirala',
      isbn: '978-9937-0-3468-1',
      category: 'Non-Fiction',
      available: true,
      copies: 3,
      image: '📗',
      description: 'Essays on human nature and creation philosophy.',
      publishYear: 1975,
    },
    {
      id: 21,
      title: 'Prateek',
      author: 'Kedar Prasad Koirala',
      isbn: '978-9937-0-3469-8',
      category: 'Fiction',
      available: true,
      copies: 2,
      image: '📘',
      description: 'Psychological novel exploring consciousness and reality.',
      publishYear: 1978,
    },
    {
      id: 22,
      title: 'Ayasko Chhora',
      author: 'Durga Prasad Subedi',
      isbn: '978-9937-0-3470-4',
      category: 'Fiction',
      available: true,
      copies: 3,
      image: '📙',
      description: 'Story about a maid\'s son and his journey through life.',
      publishYear: 1968,
    },
    {
      id: 23,
      title: 'Raghuvansham',
      author: 'Kalidasa (Nepali Translation)',
      isbn: '978-9937-0-3471-1',
      category: 'Poetry',
      available: true,
      copies: 2,
      image: '📕',
      description: 'Nepali translation of the classic Sanskrit epic poem.',
      publishYear: 1990,
    },
    {
      id: 24,
      title: 'Gitanjali',
      author: 'Rabindranath Tagore (Nepali Translation)',
      isbn: '978-9937-0-3472-8',
      category: 'Poetry',
      available: true,
      copies: 3,
      image: '📗',
      description: 'Nepali translation of famous Bengali poetry collection.',
      publishYear: 1988,
    },
    {
      id: 25,
      title: 'Jeevan Yatra',
      author: 'Rajendra Prasad Yadav',
      isbn: '978-9937-0-3473-5',
      category: 'Biography',
      available: true,
      copies: 2,
      image: '📘',
      description: 'Autobiography of a prominent Nepali literary figure.',
      publishYear: 2005,
    },
    {
      id: 26,
      title: 'Pushpalal: Jeevan Avam Krya',
      author: 'Kapil Mani Dixit',
      isbn: '978-9937-0-3474-2',
      category: 'Biography',
      available: true,
      copies: 2,
      image: '📙',
      description: 'Biography of revolutionary leader Pushpalal.',
      publishYear: 2000,
    },
    {
      id: 27,
      title: 'Premchand: Nepali Dharshan',
      author: 'Yam Prasad Subedi',
      isbn: '978-9937-0-3475-9',
      category: 'Non-Fiction',
      available: true,
      copies: 2,
      image: '📕',
      description: 'Critical analysis of Nepali philosophy and thought.',
      publishYear: 1998,
    },
    {
      id: 28,
      title: 'Himalaya Ko Chhaya',
      author: 'Indra Bahadur Rai',
      isbn: '978-9937-0-3476-6',
      category: 'Poetry',
      available: true,
      copies: 3,
      image: '📗',
      description: 'Collection of poems inspired by the Himalayan mountains.',
      publishYear: 1982,
    },
    {
      id: 29,
      title: 'Nepal Ko Mukti',
      author: 'Manmohan Adhikari',
      isbn: '978-9937-0-3477-3',
      category: 'Non-Fiction',
      available: true,
      copies: 2,
      image: '📘',
      description: 'Essays on Nepal\'s independence and political freedom.',
      publishYear: 1994,
    },
  ];

  useEffect(() => {
    setBooks(allBooks);
  }, []);

  // Login Handler
  const handleLogin = (username, password) => {
    if (username && password) {
      setIsLoggedIn(true);
      setUserInfo({ username, email: `${username}@library.com` });
      setCurrentPage('home');
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(null);
    setCurrentPage('login');
    setBorrowedBooks([]);
    setFavorites([]);
  };

  // Borrow Book Handler
  const handleBorrowBook = (book) => {
    if (!borrowedBooks.find((b) => b.id === book.id)) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
      setBorrowedBooks([
        ...borrowedBooks,
        { ...book, borrowedDate: new Date(), dueDate },
      ]);
    }
  };

  // Return Book Handler
  const handleReturnBook = (bookId) => {
    setBorrowedBooks(borrowedBooks.filter((b) => b.id !== bookId));
  };

  // Toggle Favorite
  const toggleFavorite = (book) => {
    if (favorites.find((b) => b.id === book.id)) {
      setFavorites(favorites.filter((b) => b.id !== book.id));
    } else {
      setFavorites([...favorites, book]);
    }
  };

  // Render the current page
  return (
    <div className="min-h-screen bg-white">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : currentPage === 'home' ? (
        <Home
          setCurrentPage={setCurrentPage}
          userInfo={userInfo}
          books={books}
          borrowedBooks={borrowedBooks}
          favorites={favorites}
          handleBorrowBook={handleBorrowBook}
          toggleFavorite={toggleFavorite}
          handleLogout={handleLogout}
        />
      ) : currentPage === 'books' ? (
        <Books
          setCurrentPage={setCurrentPage}
          books={books}
          borrowedBooks={borrowedBooks}
          favorites={favorites}
          handleBorrowBook={handleBorrowBook}
          toggleFavorite={toggleFavorite}
          handleLogout={handleLogout}
          userInfo={userInfo}
        />
      ) : currentPage === 'borrowed' ? (
        <MyBorrowed
          setCurrentPage={setCurrentPage}
          borrowedBooks={borrowedBooks}
          handleReturnBook={handleReturnBook}
          handleLogout={handleLogout}
          userInfo={userInfo}
        />
      ) : currentPage === 'favorites' ? (
        <Favorites
          setCurrentPage={setCurrentPage}
          favorites={favorites}
          borrowedBooks={borrowedBooks}
          handleBorrowBook={handleBorrowBook}
          toggleFavorite={toggleFavorite}
          handleLogout={handleLogout}
          userInfo={userInfo}
        />
      ) : currentPage === 'profile' ? (
        <Profile
          setCurrentPage={setCurrentPage}
          userInfo={userInfo}
          borrowedBooks={borrowedBooks}
          favorites={favorites}
          books={books}
          handleLogout={handleLogout}
        />
      ) : null}
    </div>
  );
}