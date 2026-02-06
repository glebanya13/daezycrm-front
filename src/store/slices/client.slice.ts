import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { clientApi } from '../apis/client.api';

const { getMe, logout } = clientApi.endpoints;

const initialState: IClient = {
  appointment: {},
  state: 'wait'
};

export const getMeThunk = createAsyncThunk('client/getMe', async (_, { dispatch, rejectWithValue }) => {
  const { data, error } = await dispatch(getMe.initiate(undefined, { forceRefetch: true }));
  return data ?? rejectWithValue(error);
});

export const logoutThunk = createAsyncThunk('client/logout', async (_, { dispatch, rejectWithValue }) => {
  const { data, error } = await dispatch(logout.initiate()) as { data?: any, error?: any };
  return data ?? rejectWithValue(error);
});

export const clientSlice = createSlice({
  name: 'client',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string | undefined>) => {
      state.token = action.payload;
    },
    updateAppointment: (state, action: PayloadAction<{ key: keyof IAppointmentData, value: any }>) => {
      const { key, value } = action.payload;
      state.appointment[key] = value;
    },
    setAppointment: (state, action: PayloadAction<IAppointmentData>) => {
      state.appointment = action.payload;
    },
    resetAppointment: (state) => {
      state.appointment = {};
    },
    setAuthState: (state, action: PayloadAction<AuthState>) => {
      state.state = action.payload;
    }
  },
  extraReducers: {
    [getMeThunk.fulfilled.type]: (state, action: PayloadAction<IClientInfo>) => {
      const { is_client, is_employee } = action.payload;
      state.info = action.payload;
      state.state = 'auth';
      state.role = is_client ? 'client' : is_employee ? 'employee' : 'company';
    },
    [getMeThunk.rejected.type]: (state) => {
      state.state = 'unauth';
      state.token = undefined;
      state.info = undefined;
    }
  }
});
