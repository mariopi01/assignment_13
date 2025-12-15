
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar?: string | null;
}

// Definisi tipe data Location
interface Location {
  lat: number;
  long: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  location: Location | null; // State location ditambahkan
}

// Helper untuk mengambil User dari LocalStorage
const getUserFromStorage = (): User | null => {
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    return null;
  }
};

// Helper untuk mengambil Location dari LocalStorage
const getLocationFromStorage = (): Location | null => {
  try {
    const locStr = localStorage.getItem('location');
    return locStr ? JSON.parse(locStr) : null;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  user: getUserFromStorage(),
  token: localStorage.getItem('token'),
  location: getLocationFromStorage(), // Inisialisasi awal
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    // Reducer baru untuk menyimpan lokasi
    setLocation: (state, action: PayloadAction<Location>) => {
      state.location = action.payload;
      localStorage.setItem('location', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.location = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('location');
    },
  },
});

export const { setCredentials, setLocation, logout } = authSlice.actions;
export default authSlice.reducer;