import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import {
  selectAuth,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectRegistrationData,
  login,
  register,
  verifyEmail,
  resendOTP,
  googleLogin,
  logout,
  forgotPassword,
  resetPassword,
  updatePassword,
  getCurrentUser,
  clearError,
  clearRegistrationData,
} from '../store/slices/authSlice';

// Custom hook for authentication
export const useAuth = () => {
  const dispatch = useDispatch();
  
  // Selectors
  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const registrationData = useSelector(selectRegistrationData);
  
  // Action creators
  const loginUser = useCallback((credentials) => {
    return dispatch(login(credentials));
  }, [dispatch]);
  
  const registerUser = useCallback((userData) => {
    return dispatch(register(userData));
  }, [dispatch]);
  
  const verifyUserEmail = useCallback((verificationData) => {
    return dispatch(verifyEmail(verificationData));
  }, [dispatch]);
  
  const resendVerificationOTP = useCallback((email) => {
    return dispatch(resendOTP(email));
  }, [dispatch]);
  
  const loginWithGoogle = useCallback((token) => {
    return dispatch(googleLogin(token));
  }, [dispatch]);
  
  const logoutUser = useCallback(() => {
    return dispatch(logout());
  }, [dispatch]);
  
  const sendForgotPassword = useCallback((email) => {
    return dispatch(forgotPassword(email));
  }, [dispatch]);
  
  const resetUserPassword = useCallback((resetData) => {
    return dispatch(resetPassword(resetData));
  }, [dispatch]);
  
  const updateUserPassword = useCallback((passwordData) => {
    return dispatch(updatePassword(passwordData));
  }, [dispatch]);
  
  const fetchCurrentUser = useCallback(() => {
    return dispatch(getCurrentUser());
  }, [dispatch]);
  
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);
  
  const clearRegistrationInfo = useCallback(() => {
    dispatch(clearRegistrationData());
  }, [dispatch]);
  
  // Helper functions
  const isEmailVerificationPending = registrationData !== null;
  
  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);
  
  const isAdmin = useCallback(() => {
    return user?.role === 'admin';
  }, [user]);
  
  const getUserInitials = useCallback(() => {
    if (!user) return '';
    return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
  }, [user]);
  
  const getUserFullName = useCallback(() => {
    if (!user) return '';
    return `${user.firstName || ''} ${user.lastName || ''}`.trim();
  }, [user]);
  
  return {
    // State
    auth,
    user,
    isAuthenticated,
    loading,
    error,
    registrationData,
    isEmailVerificationPending,
    
    // Actions
    loginUser,
    registerUser,
    verifyUserEmail,
    resendVerificationOTP,
    loginWithGoogle,
    logoutUser,
    sendForgotPassword,
    resetUserPassword,
    updateUserPassword,
    fetchCurrentUser,
    clearAuthError,
    clearRegistrationInfo,
    
    // Helpers
    hasRole,
    isAdmin,
    getUserInitials,
    getUserFullName,
  };
};

export default useAuth;