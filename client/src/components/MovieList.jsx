import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies, setCategory } from '../features/movies/moviesSlice';
import { addToWishlist } from '../features/wishlist/wishlistSlice';

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, status, currentCategory } = useSelector((state) => state.movies);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchMovies(currentCategory));
    }
  }, [dispatch, status, currentCategory]);

  const categories = [
    { id: 'popular', name: 'Popular' },
    { id: 'top_rated', name: 'Top Rated' },
    { id: 'upcoming', name: 'Upcoming' },
    { id: 'now_playing', name: 'Now Playing' },
  ];

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
    dispatch(fetchMovies(category));
  };

  const isInWishlist = (movieId) => {
    return wishlistItems.some((item) => item.id === movieId);
  };

  if (status === 'loading') {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="text-6xl mb-4">📡</div>
          <h2 className="text-2xl font-bold text-white mb-2">Failed to fetch data</h2>
          <p className="text-gray-400 mb-6">Unable to load movies. Please check your connection.</p>
          <button
            onClick={() => dispatch(fetchMovies(currentCategory))}
            className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-md text-white transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium ${
              currentCategory === category.id
                ? 'bg-red-600 text-white'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            {category.name}
          </button>
        ))}
        
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-80 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                }}
              />
              <button
                onClick={() => dispatch(addToWishlist(movie))}
                className={`absolute top-2 right-2 p-2 rounded-full ${
                  isInWishlist(movie.id) ? 'text-red-500' : 'text-white bg-black bg-opacity-50'
                }`}
                title={isInWishlist(movie.id) ? 'In Wishlist' : 'Add to Wishlist'}
              >
                {isInWishlist(movie.id) ? '❤️' : '🤍'}
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-1 truncate">{movie.title}</h3>
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>⭐ {movie.vote_average.toFixed(1)}</span>
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
