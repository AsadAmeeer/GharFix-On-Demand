import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await API.get('/auth/me');
      const normalizedUser = {
        ...response.data,
        id: response.data.id || response.data._id,
      };
      setUser(normalizedUser);
      localStorage.setItem('user', JSON.stringify(normalizedUser));
    } catch (error) {
      if (token && token.startsWith('mock-')) {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
          setLoading(false);
          return;
        }
      }
      console.error('Failed to fetch user:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setToken(response.data.token);
      setUser(response.data.user);
      return response.data;
    } catch (err) {
      // Fallback for offline demo credentials
      const cleanEmail = (email || '').trim().toLowerCase();
      const savedProfileRaw = localStorage.getItem(`gharfix_profile_${cleanEmail}`);
      const savedProfile = savedProfileRaw ? JSON.parse(savedProfileRaw) : {};
      if (cleanEmail === 'admin@gharfix.com' && password === 'password123') {
        const savedAvatar = localStorage.getItem(`gharfix_avatar_${cleanEmail}`) || '';
        const mockAdminUser = {
          id: 'admin-1',
          name: 'GharFix Administrator',
          email: 'admin@gharfix.com',
          role: 'admin',
          ...savedProfile,
          profileImage: savedAvatar,
        };
        const mockToken = 'mock-admin-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockAdminUser));
        setToken(mockToken);
        setUser(mockAdminUser);
        return { success: true, token: mockToken, user: mockAdminUser };
      }
      if (cleanEmail === 'subadmin@gharfix.com' && password === 'password123') {
        const savedAvatar = localStorage.getItem(`gharfix_avatar_${cleanEmail}`) || '';
        const mockSubAdminUser = {
          id: 'subadmin-1',
          name: 'Zainab Sub-Admin',
          email: 'subadmin@gharfix.com',
          role: 'sub_admin',
          dashboardAccess: true,
          permissions: { canApproveUsers: true, canVerifyWorkers: true },
          ...savedProfile,
          profileImage: savedAvatar,
        };
        const mockToken = 'mock-subadmin-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockSubAdminUser));
        setToken(mockToken);
        setUser(mockSubAdminUser);
        return { success: true, token: mockToken, user: mockSubAdminUser };
      }
      if (
        (cleanEmail === 'ahmed.customer@gmail.com' ||
          cleanEmail === 'asad.customer@gmail.com' ||
          cleanEmail === 'asadameer656@gmail.com') &&
        password === 'password123'
      ) {
        const savedAvatar = localStorage.getItem(`gharfix_avatar_${cleanEmail}`) || '';
        const mockCustUser = {
          id: 'cust-1',
          name: 'Asad Ameer',
          email: cleanEmail,
          role: 'customer',
          ...savedProfile,
          profileImage: savedAvatar,
        };
        const mockToken = 'mock-cust-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockCustUser));
        setToken(mockToken);
        setUser(mockCustUser);
        return { success: true, token: mockToken, user: mockCustUser };
      }
      if (
        (cleanEmail === 'kashif@electrician.com' ||
          cleanEmail === 'abdullah@electrician.com') &&
        password === 'password123'
      ) {
        const savedAvatar = localStorage.getItem(`gharfix_avatar_${cleanEmail}`) || '';
        const mockWorkerUser = {
          id: 'worker-1',
          name: 'Muhammad Abdullah',
          email: cleanEmail,
          role: 'worker',
          ...savedProfile,
          profileImage: savedAvatar,
        };
        const mockToken = 'mock-worker-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockWorkerUser));
        setToken(mockToken);
        setUser(mockWorkerUser);
        return { success: true, token: mockToken, user: mockWorkerUser };
      }
      throw err;
    }
  };

  const register = async (userData) => {
    const response = await API.post('/auth/register', userData);
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setToken(response.data.token);
      setUser(response.data.user);
    }
    return response.data;
  };

  const updateUserProfile = async (profileUpdates) => {
    const cleanEmail = (user?.email || '').trim().toLowerCase();
    let mergedUser = {
      ...user,
      ...profileUpdates,
      address: {
        ...(user?.address || {}),
        ...(profileUpdates?.address || {}),
      },
    };

    if (token && !token.startsWith('mock-')) {
      try {
        const res = await API.put('/auth/profile', profileUpdates);
        if (res?.data?.user) {
          mergedUser = { ...mergedUser, ...res.data.user };
        }
      } catch (error) {
        console.error('Failed to sync profile details to server, saved locally:', error);
      }
    }

    if (cleanEmail) {
      localStorage.setItem(
        `gharfix_profile_${cleanEmail}`,
        JSON.stringify({
          name: mergedUser.name,
          phone: mergedUser.phone,
          cnic: mergedUser.cnic,
          address: mergedUser.address,
        })
      );
    }

    setUser(mergedUser);
    localStorage.setItem('user', JSON.stringify(mergedUser));
    return mergedUser;
  };

  const updateProfilePicture = async (profileImage) => {
    const activeToken = token || localStorage.getItem('token');
    let serverUser = null;

    if (activeToken && !activeToken.startsWith('mock-')) {
      const res = await API.put('/auth/profile-picture', { profileImage });
      if (res?.data?.user) {
        serverUser = res.data.user;
      }
    }

    const cleanEmail = (user?.email || serverUser?.email || '').trim().toLowerCase();
    if (cleanEmail) {
      if (profileImage) {
        localStorage.setItem(`gharfix_avatar_${cleanEmail}`, profileImage);
      } else {
        localStorage.removeItem(`gharfix_avatar_${cleanEmail}`);
      }
    }

    const updatedUser = {
      ...user,
      ...(serverUser || {}),
      profileImage,
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfilePicture, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
