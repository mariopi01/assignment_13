// // import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// // interface User {
// //   id: number;
// //   name: string;
// //   email: string;
// //   phone: string;
// //   avatar?: string | null;
// // }

// // interface AuthState {
// //   user: User | null;
// //   token: string | null;
// // }

// // const initialState: AuthState = {
// //   user: null,
// //   token: localStorage.getItem('token'), // Persist token sederhana
// // };

// // const authSlice = createSlice({
// //   name: 'auth',
// //   initialState,
// //   reducers: {
// //     setCredentials: (
// //       state,
// //       action: PayloadAction<{ user: User;HNtoken: string }>
// //     ) => {
// //       state.user = action.payload.user;
// //       state.token = action.payload.token;
// //       localStorage.setItem('token', action.payload.token);
// //     },
// //     logout: (state) => {
// //       state.user = null;
// //       state.token = null;
// //       localStorage.removeItem('token');
// //     },
// //   },
// // });

// // export const { setCredentials, logout } = authSlice.actions;
// // export default authSlice.reducer;


// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   avatar?: string | null;
// }

// interface AuthState {
//   user: User | null;
//   token: string | null;
// }

// const initialState: AuthState = {
//   user: null,
//   token: localStorage.getItem('token'),
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     // PERBAIKAN: Ubah 'HNtoken' menjadi 'token' di dalam PayloadAction
//     setCredentials: (
//       state,
//       action: PayloadAction<{ user: User; token: string }>
//     ) => {
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//       localStorage.setItem('token', action.payload.token);
//     },
//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       localStorage.removeItem('token');
//     },
//   },
// });

// export const { setCredentials, logout } = authSlice.actions;
// export default authSlice.reducer;


import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar?: string | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
}

// 1. Buat helper function untuk membaca user dari localStorage dengan aman
const getUserFromStorage = (): User | null => {
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    return null;
  }
};

const initialState: AuthState = {
  user: getUserFromStorage(), // 2. Set nilai awal user dari localStorage
  token: localStorage.getItem('token'),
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
      
      // 3. Simpan token DAN user ke localStorage saat login
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      
      // 4. Hapus token DAN user dari localStorage saat logout
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;