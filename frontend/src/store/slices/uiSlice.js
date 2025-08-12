import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  // Theme
  theme: 'light', // 'light' or 'dark'
  
  // Modals
  modals: {
    login: false,
    register: false,
    forgotPassword: false,
    resetPassword: false,
    createTeam: false,
    createProject: false,
    editProfile: false,
    teamApplication: false,
    bidModal: false,
    confirmDialog: false,
  },
  
  // Toast notifications
  toasts: [],
  
  // Loading states for global actions
  globalLoading: false,
  
  // Sidebar state
  sidebarOpen: false,
  
  // Mobile menu state
  mobileMenuOpen: false,
  
  // Search state
  searchOpen: false,
  
  // Notification panel
  notificationPanelOpen: false,
  
  // Filters panel (for mobile)
  filtersPanelOpen: false,
  
  // Current page title
  pageTitle: 'TeamUpHub',
  
  // Breadcrumbs
  breadcrumbs: [],
  
  // Confirm dialog data
  confirmDialog: {
    open: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    onConfirm: null,
    onCancel: null,
    variant: 'default', // 'default', 'danger', 'warning'
  },
  
  // Current bid modal data
  bidModal: {
    open: false,
    projectId: null,
    project: null,
  },
  
  // Team application modal data
  teamApplicationModal: {
    open: false,
    teamId: null,
    team: null,
    role: null,
  },
};

// UI slice
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Theme actions
    setTheme: (state, action) => {
      state.theme = action.payload;
      // Update document class for CSS
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', action.payload === 'dark');
      }
    },
    
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      // Update document class for CSS
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', state.theme === 'dark');
      }
    },
    
    // Modal actions
    openModal: (state, action) => {
      const modalName = action.payload;
      if (state.modals.hasOwnProperty(modalName)) {
        state.modals[modalName] = true;
      }
    },
    
    closeModal: (state, action) => {
      const modalName = action.payload;
      if (state.modals.hasOwnProperty(modalName)) {
        state.modals[modalName] = false;
      }
    },
    
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(modalName => {
        state.modals[modalName] = false;
      });
    },
    
    // Toast actions
    addToast: (state, action) => {
      const toast = {
        id: Date.now() + Math.random(),
        type: 'info', // 'success', 'error', 'warning', 'info'
        title: '',
        message: '',
        duration: 5000,
        ...action.payload,
      };
      state.toasts.push(toast);
    },
    
    removeToast: (state, action) => {
      const toastId = action.payload;
      state.toasts = state.toasts.filter(toast => toast.id !== toastId);
    },
    
    clearAllToasts: (state) => {
      state.toasts = [];
    },
    
    // Sidebar actions
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    
    setSidebar: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    
    // Mobile menu actions
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    
    setMobileMenu: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    
    // Search actions
    toggleSearch: (state) => {
      state.searchOpen = !state.searchOpen;
    },
    
    setSearch: (state, action) => {
      state.searchOpen = action.payload;
    },
    
    // Notification panel actions
    toggleNotificationPanel: (state) => {
      state.notificationPanelOpen = !state.notificationPanelOpen;
    },
    
    setNotificationPanel: (state, action) => {
      state.notificationPanelOpen = action.payload;
    },
    
    // Filters panel actions
    toggleFiltersPanel: (state) => {
      state.filtersPanelOpen = !state.filtersPanelOpen;
    },
    
    setFiltersPanel: (state, action) => {
      state.filtersPanelOpen = action.payload;
    },
    
    // Page title actions
    setPageTitle: (state, action) => {
      state.pageTitle = action.payload;
      // Update document title
      if (typeof document !== 'undefined') {
        document.title = `${action.payload} - TeamUpHub`;
      }
    },
    
    // Breadcrumbs actions
    setBreadcrumbs: (state, action) => {
      state.breadcrumbs = action.payload;
    },
    
    addBreadcrumb: (state, action) => {
      state.breadcrumbs.push(action.payload);
    },
    
    clearBreadcrumbs: (state) => {
      state.breadcrumbs = [];
    },
    
    // Global loading actions
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },
    
    // Confirm dialog actions
    openConfirmDialog: (state, action) => {
      state.confirmDialog = {
        ...state.confirmDialog,
        open: true,
        ...action.payload,
      };
    },
    
    closeConfirmDialog: (state) => {
      state.confirmDialog = {
        ...initialState.confirmDialog,
        open: false,
      };
    },
    
    // Bid modal actions
    openBidModal: (state, action) => {
      state.bidModal = {
        open: true,
        projectId: action.payload.projectId,
        project: action.payload.project,
      };
    },
    
    closeBidModal: (state) => {
      state.bidModal = {
        open: false,
        projectId: null,
        project: null,
      };
    },
    
    // Team application modal actions
    openTeamApplicationModal: (state, action) => {
      state.teamApplicationModal = {
        open: true,
        teamId: action.payload.teamId,
        team: action.payload.team,
        role: action.payload.role,
      };
    },
    
    closeTeamApplicationModal: (state) => {
      state.teamApplicationModal = {
        open: false,
        teamId: null,
        team: null,
        role: null,
      };
    },
  },
});

// Export actions
export const {
  // Theme
  setTheme,
  toggleTheme,
  
  // Modals
  openModal,
  closeModal,
  closeAllModals,
  
  // Toasts
  addToast,
  removeToast,
  clearAllToasts,
  
  // Sidebar
  toggleSidebar,
  setSidebar,
  
  // Mobile menu
  toggleMobileMenu,
  setMobileMenu,
  
  // Search
  toggleSearch,
  setSearch,
  
  // Notification panel
  toggleNotificationPanel,
  setNotificationPanel,
  
  // Filters panel
  toggleFiltersPanel,
  setFiltersPanel,
  
  // Page title
  setPageTitle,
  
  // Breadcrumbs
  setBreadcrumbs,
  addBreadcrumb,
  clearBreadcrumbs,
  
  // Global loading
  setGlobalLoading,
  
  // Confirm dialog
  openConfirmDialog,
  closeConfirmDialog,
  
  // Bid modal
  openBidModal,
  closeBidModal,
  
  // Team application modal
  openTeamApplicationModal,
  closeTeamApplicationModal,
} = uiSlice.actions;

// Convenience action creators
export const showSuccessToast = (message, title = 'Success') => 
  addToast({ type: 'success', title, message });

export const showErrorToast = (message, title = 'Error') => 
  addToast({ type: 'error', title, message });

export const showWarningToast = (message, title = 'Warning') => 
  addToast({ type: 'warning', title, message });

export const showInfoToast = (message, title = 'Info') => 
  addToast({ type: 'info', title, message });

// Selectors
export const selectTheme = (state) => state.ui.theme;
export const selectModals = (state) => state.ui.modals;
export const selectToasts = (state) => state.ui.toasts;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectMobileMenuOpen = (state) => state.ui.mobileMenuOpen;
export const selectSearchOpen = (state) => state.ui.searchOpen;
export const selectNotificationPanelOpen = (state) => state.ui.notificationPanelOpen;
export const selectFiltersPanelOpen = (state) => state.ui.filtersPanelOpen;
export const selectPageTitle = (state) => state.ui.pageTitle;
export const selectBreadcrumbs = (state) => state.ui.breadcrumbs;
export const selectGlobalLoading = (state) => state.ui.globalLoading;
export const selectConfirmDialog = (state) => state.ui.confirmDialog;
export const selectBidModal = (state) => state.ui.bidModal;
export const selectTeamApplicationModal = (state) => state.ui.teamApplicationModal;

// Modal selectors
export const selectLoginModal = (state) => state.ui.modals.login;
export const selectRegisterModal = (state) => state.ui.modals.register;
export const selectForgotPasswordModal = (state) => state.ui.modals.forgotPassword;
export const selectCreateTeamModal = (state) => state.ui.modals.createTeam;
export const selectCreateProjectModal = (state) => state.ui.modals.createProject;
export const selectEditProfileModal = (state) => state.ui.modals.editProfile;

export default uiSlice.reducer;