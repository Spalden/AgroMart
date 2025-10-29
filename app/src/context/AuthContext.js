import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthAPI, setAuthToken } from '../services/api';
import { Alert } from 'react-native';

const AuthContext = createContext({});
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      const user = await AsyncStorage.getItem('user');
      if (token && user) {
        setAuthToken(token);
        setState({
          token,
          user: JSON.parse(user),
          role: JSON.parse(user).role,
          loading: false,
        });
      } else {
        setState((s) => ({ ...s, loading: false }));
      }
    })();
  }, []);

  const login = async (email, password) => {
    const { data } = await AuthAPI.login(email, password);
    const { token, user } = data.data;
    setAuthToken(token);
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    setState({ token, user, loading: false });
  };

  const register = async (payload) => {
    await AuthAPI.register(payload);
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(['token', 'user']);
    setAuthToken(undefined);
    setState({ loading: false });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🚨 Add default export to avoid router warnings
export default AuthProvider;
