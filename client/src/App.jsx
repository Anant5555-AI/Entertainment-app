import { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './app/store';
import { fetchMovies } from './features/movies/moviesSlice';
import Navbar from './components/Navbar';
import MovieList from './components/MovieList';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Fetch initial movies when the app loads
    dispatch(fetchMovies('popular'));
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navbar />
      <main className="flex-grow">
        <MovieList />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
