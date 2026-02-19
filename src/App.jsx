import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MainPage from './pages/MainPage';
import MovieDetails from './pages/MovieDetails';
import Search from './pages/Search';
import Auth from './pages/Auth';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="app relative bg-netflix-black min-h-screen text-white font-sans">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Auth />} />
          <Route path="/" element={<ProtectedRoute><MainPage key="home" type="movie" /></ProtectedRoute>} />
          <Route path="/tv" element={<ProtectedRoute><MainPage key="tv" type="tv" /></ProtectedRoute>} />
          <Route path="/movies" element={<ProtectedRoute><MainPage key="movies" type="movie" /></ProtectedRoute>} />
          <Route path="/new" element={<ProtectedRoute><MainPage key="new" type="new" /></ProtectedRoute>} />
          <Route path="/mylist" element={<ProtectedRoute><MainPage key="list" type="list" /></ProtectedRoute>} />
          <Route path="/search" element={<ProtectedRoute><Search /></ProtectedRoute>} />
          <Route path="/movie/:id" element={<ProtectedRoute><MovieDetails /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
