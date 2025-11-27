'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { isAuthenticated, logout, getProfile } from '../lib/auth';
import RegionSelector from './RegionSelector';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticatedUser, setIsAuthenticatedUser] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const auth = isAuthenticated();
      setIsAuthenticatedUser(auth);

      if (auth) {
        const profileResult = await getProfile();
        if (profileResult.success) {
          setUser(profileResult.user);
        } else {
          setIsAuthenticatedUser(false);
        }
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsAuthenticatedUser(false);
    setUser(null);
    router.push('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand d-flex align-items-center">
          <span className="fs-3 fw-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">AI Global</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-controls="navbarNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link href="/" className="nav-link text-gray-700">Home</Link>
            </li>
            <li className="nav-item">
              <Link href="/pricing" className="nav-link text-gray-700">Pricing</Link>
            </li>
            <li className="nav-item">
              <Link href="/dashboard" className="nav-link text-gray-700">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link href="/team" className="nav-link text-gray-700">Team</Link>
            </li>
            <li className="nav-item">
              <Link href="/contact" className="nav-link text-gray-700">Contact</Link>
            </li>
            <li className="nav-item">
              <div className="d-flex align-items-center">
                <RegionSelector />
              </div>
            </li>
          </ul>

          <ul className="navbar-nav">
            {isAuthenticatedUser ? (
              <li className="nav-item d-flex align-items-center">
                <span className="text-sm text-gray-700 me-3">
                  Welcome, {user?.email || 'User'}
                </span>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline-secondary"
                >
                  Sign Out
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    href="/login"
                    className="btn btn-outline-primary me-2"
                  >
                    Sign In
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    href="/signup"
                    className="btn btn-primary"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}