import { appointmentApi } from './apis/appointment.api';
import { clientApi } from './apis/client.api';
import { clientSlice } from './slices/client.slice';
import { companyApi } from './apis/company.api';
import { configureStore } from '@reduxjs/toolkit';
import { employeeApi } from './apis/employee.api';
import { scheduleApi } from './apis/schedule.api';
import { serviceApi } from './apis/service.api';
import { setupListeners } from '@reduxjs/toolkit/query';


export const store = configureStore({
  reducer: {
    [clientApi.reducerPath]: clientApi.reducer,
    [companyApi.reducerPath]: companyApi.reducer,
    [employeeApi.reducerPath]: employeeApi.reducer,
    [scheduleApi.reducerPath]: scheduleApi.reducer,
    [appointmentApi.reducerPath]: appointmentApi.reducer,
    [serviceApi.reducerPath]: serviceApi.reducer,
    [clientSlice.name]: clientSlice.reducer,
  },
  middleware: (d) => d({ serializableCheck: false }).concat(clientApi.middleware, companyApi.middleware, employeeApi.middleware, scheduleApi.middleware, appointmentApi.middleware, serviceApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
