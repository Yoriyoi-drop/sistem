// src/lib/auth.js
// Authentication service for frontend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Store tokens in localStorage (in a real app, consider using httpOnly cookies)
const TOKEN_KEY = 'ai_global_access_token';
const REFRESH_TOKEN_KEY = 'ai_global_refresh_token';

// Save tokens to localStorage
export const saveTokens = (accessToken, refreshToken) => {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

// Get access token from localStorage
export const getAccessToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Get refresh token from localStorage
export const getRefreshToken = () => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

// Remove tokens from localStorage
export const removeTokens = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

// Register user
export const register = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (data.success) {
      saveTokens(data.data.accessToken, data.data.refreshToken);
      return { success: true, user: data.data.user };
    } else {
      return { success: false, error: data.error || 'Registration failed' };
    }
  } catch (error) {
    return { success: false, error: error.message || 'Network error' };
  }
};

// Login user
export const login = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (data.success) {
      saveTokens(data.data.accessToken, data.data.refreshToken);
      return { success: true, user: data.data.user };
    } else {
      return { success: false, error: data.error || 'Login failed' };
    }
  } catch (error) {
    return { success: false, error: error.message || 'Network error' };
  }
};

// Get user profile
export const getProfile = async () => {
  try {
    const token = getAccessToken();
    if (!token) {
      return { success: false, error: 'No access token found' };
    }

    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (data.success) {
      return { success: true, user: data.data.user };
    } else {
      // If token expired, try to refresh
      if (response.status === 403 || response.status === 401) {
        const refreshResult = await refreshToken();
        if (refreshResult.success) {
          // Retry the original request
          return getProfile();
        }
      }
      return { success: false, error: data.error || 'Failed to get profile' };
    }
  } catch (error) {
    return { success: false, error: error.message || 'Network error' };
  }
};

// Refresh access token
export const refreshToken = async () => {
  try {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      return { success: false, error: 'No refresh token found' };
    }

    const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json();

    if (data.success) {
      saveTokens(data.data.accessToken, data.data.refreshToken);
      return { success: true };
    } else {
      // If refresh fails, remove tokens and redirect to login
      removeTokens();
      return { success: false, error: data.error || 'Token refresh failed' };
    }
  } catch (error) {
    removeTokens();
    return { success: false, error: error.message || 'Network error' };
  }
};

// Logout user
export const logout = async () => {
  try {
    const token = getAccessToken();
    if (token) {
      // Optionally notify the backend to invalidate the token
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
    }
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    removeTokens();
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAccessToken();
};