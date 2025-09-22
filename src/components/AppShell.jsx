import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Home, Compass, Plus, User, BookOpen, Bell, Settings } from 'lucide-react';
import { useUser } from '../context/UserContext';

export const AppShell = ({ children }) => {
  const location = useLocation();
  const { user, isAuthenticated, login } = useUser();
  const [searchQuery, setSearchQuery] = useState('');

  const handleGuestLogin = () => {
    login({
      userId: 'guest_' + Date.now(),
      username: 'Guest User',
      email: 'guest@example.com',
      walletAddress: null,
      learningGoals: [],
      progressData: {},
      createdContentIds: [],
      tipHistory: []
    });
  };

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Explore', href: '/explore', icon: Compass },
    { name: 'Create', href: '/create', icon: Plus },
    { name: 'Dashboard', href: '/dashboard', icon: User },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Top Navigation */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="bg-primary text-white p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">Web3 LearnLink</h1>
                <p className="text-xs text-text-secondary">Learn Web3, Teach Web3, Earn Together</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search courses, tutorials, creators..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="h-5 w-5 text-text-secondary" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Settings className="h-5 w-5 text-text-secondary" />
              </button>
              {!isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleGuestLogin}
                    className="px-4 py-2 text-sm text-primary hover:bg-primary hover:text-white border border-primary rounded-lg transition-colors"
                  >
                    Continue as Guest
                  </button>
                  <ConnectButton />
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <ConnectButton />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="text-sm text-text-primary">{user?.username}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-surface border-r border-gray-200 min-h-screen">
          <nav className="p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};