
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for existing session on mount
    const storedUser = localStorage.getItem('discord_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to parse stored user data:', error);
        localStorage.removeItem('discord_user');
      }
    }
    setIsLoading(false);
  }, []);

  // Mock Discord OAuth2 login
  // TODO: Replace with real Discord OAuth2 flow
  // Real implementation will redirect to Discord OAuth2 URL:
  // https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code&scope=identify%20guilds
  const login = () => {
    // Mock user data - replace with actual Discord API response
    const mockUser = {
      userId: '123456789012345678',
      username: 'DiscordUser',
      discriminator: '1234',
      avatar: 'https://cdn.discordapp.com/embed/avatars/0.png',
      // In real implementation, avatar URL will be:
      // `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.png`
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('discord_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('discord_user');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
