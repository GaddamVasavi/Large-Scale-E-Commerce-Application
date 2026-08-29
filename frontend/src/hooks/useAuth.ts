import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetMeQuery,
} from '../services/authApi';
import { setCredentials, logout as logoutAction, setLoading } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, accessToken } = useAppSelector((state) => state.auth);

  const [loginMutation] = useLoginMutation();
  const [registerMutation] = useRegisterMutation();
  const [logoutMutation] = useLogoutMutation();

  const { data: userData, isLoading: isUserLoading, isError } = useGetMeQuery(undefined, {
    skip: !accessToken,
  });

  useEffect(() => {
    if (userData) {
      dispatch(setCredentials({ user: userData, accessToken: accessToken as string }));
    } else if (isError) {
      dispatch(logoutAction());
    } else if (!isUserLoading && !accessToken) {
      dispatch(setLoading(false));
    }
  }, [userData, isError, accessToken, isUserLoading, dispatch]);

  const login = async (credentials: any) => {
    const result = await loginMutation(credentials).unwrap();
    dispatch(setCredentials(result));
    return result;
  };

  const register = async (userData: any) => {
    const result = await registerMutation(userData).unwrap();
    dispatch(setCredentials(result));
    return result;
  };

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } finally {
      dispatch(logoutAction());
    }
  };

  const isAdmin = user?.role === 'admin';

  return {
    user,
    isAuthenticated,
    isLoading: isLoading || isUserLoading,
    login,
    register,
    logout,
    isAdmin,
  };
};
