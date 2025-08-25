import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_KEY = '2bc936b7f74b0401a479650dcd2af1a6'; // Replace with your valid TMDB API key
const API_URL = 'https://api.themoviedb.org/3';

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (category = 'popular', { rejectWithValue }) => {
    try {
      // Making real API call to TMDB

      const url = `${API_URL}/movie/${category}?api_key=${API_KEY}&language=en-US&page=1`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error fetching movies:', error);
      return rejectWithValue(error.message);
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [],
    status: 'idle',
    error: null,
    currentCategory: 'popular',
  },
  reducers: {
    setCategory: (state, action) => {
      state.currentCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading';
        state.error = null; // Clear previous errors
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.movies = action.payload || []; // Ensure we always have an array
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load movies';
        state.movies = []; // Reset movies to empty array on error
      });
  },
});

export const { setCategory } = moviesSlice.actions;
export default moviesSlice.reducer;
