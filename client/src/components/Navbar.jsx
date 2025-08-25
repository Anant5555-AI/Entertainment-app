import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';

// Simple error boundary for the Navbar
class NavbarErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI if the Navbar fails
      return (
        <nav className="bg-gray-900 text-white p-4">
          <div className="container mx-auto">
            <a href="/" className="text-2xl font-bold text-red-600">
              FlixHub
            </a>
          </div>
        </nav>
      );
    }

    return this.props.children;
  }
}

const NavbarContent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isClient, setIsClient] = useState(false);
  const dispatch = useDispatch();
  
  // Safely get auth state with defaults
  const { isAuthenticated = false, user = {} } = useSelector((state) => state.auth || {});
  // Safely get wishlist count with default 0
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const wishlistCount = wishlistItems.length;
  
  // Ensure component is mounted (client-side only)
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Don't render on server-side
  if (!isClient) {
    return null;
  }

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0">
          <a href="#" className="text-2xl font-bold text-red-600">
            FlixHub
          </a>
        </div>

        <div className="w-full md:w-1/3 px-4">
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full px-4 py-2 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-6 mt-4 md:mt-0">
          <button className="relative">
            <span className="text-xl">❤️</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>
          
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-white">Welcome, {user?.name || 'User'}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-md text-white text-sm font-medium">
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

// Wrap the Navbar with error boundary
const Navbar = () => (
  <NavbarErrorBoundary>
    <NavbarContent />
  </NavbarErrorBoundary>
);

export default Navbar;
