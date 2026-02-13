import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/api';

// Async thunk for login
export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            // Simulate API call
            // In a real app, this would be await authService.login(credentials);
            // For this assignment, we'll manually simulate the delay and response here 
            // or use the service I defined.
            const response = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (credentials.email) {
                        resolve({
                            user: { name: 'Demo User', email: credentials.email, role: 'Admin' },
                            token: 'fake-jwt-token'
                        });
                    } else {
                        reject({ message: 'Invalid credentials' });
                    }
                }, 1000);
            });
            return response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const logout = createAsyncThunk('auth/logout', async () => {
    return await authService.logout();
});

const initialState = {
    user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
    token: localStorage.getItem('token') || null,
    isLoading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // Standard reducers if needed
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                localStorage.setItem('user', JSON.stringify(action.payload.user));
                localStorage.setItem('token', action.payload.token);
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || 'Login failed';
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            });
    },
});

export const { clearError } = authSlice.actions;

export default authSlice.reducer;
