import { baseQuery, getPostQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const appointmentApi = createApi({
  reducerPath: 'appointment/api',
  baseQuery,
  tagTypes: ['UserAppointments', 'BranchAppointments'],
  endpoints: ({ mutation, query }) => ({
    createAppointment: mutation<void, ICreateAppointmentMutation<ICreateAppointmentBody>>({
      query: (a) => getPostQuery(`appointments/${a.branchId}/`, a),
      invalidatesTags: ['UserAppointments']
    }),
    getActiveAppointments: query<IAppointment[], void>({
      query: () => 'appointments/user/active/',
      providesTags: ['UserAppointments']
    }),
    getLastAppointments: query<IAppointment[], void>({
      query: () => 'appointments/user/last/',
      providesTags: ['UserAppointments']
    }),
    getBranchAppointments: query<IAppointment[], IGetBranchAppointmentsProps>({
      query: ({ branchId, date }) => ({
        url: `appointments/${branchId}/`,
        params: date ? { date: date.format('YYYY-MM-DD') } : undefined
      }),
      providesTags: ['BranchAppointments']
    }),
    getUserAppointment: query<IAppointment, IGetUserAppointmentProps>({
      query: ({ appointmentId }) => `appointments/user/${appointmentId}/`,
    }),
    deleteUserAppointment: mutation<void, IGetUserAppointmentProps>({
      query: ({ appointmentId }) => ({
        url: `appointments/user/${appointmentId}/`,
        method: 'DELETE'
      }),
      invalidatesTags: ['UserAppointments']
    }),
    deleteAppointment: mutation<void, IDeleteAppointmentProps>({
      query: ({ appointmentId, branchId }) => ({
        url: `appointments/${branchId}/${appointmentId}/`,
        method: 'DELETE'
      }),
      invalidatesTags: ['BranchAppointments']
    }),
    updateUserAppointment: mutation<IAppointment, IUpdateAppointmentMutation<Partial<ICreateAppointmentBody>>>({
      query: ({ body, appointmentId }) => {
        return ({
          url: `appointments/user/${appointmentId}/`,
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['UserAppointments']
    }),
    setFinalPrice: mutation<void, ISetFinalPriceProps>({
      query: ({ branchId, appointmentId, final_price }) => {
        return ({
          url: `appointments/${branchId}/${appointmentId}/final-price/`,
          method: 'POST',
          body: { final_price }
        });
      },
      invalidatesTags: ['BranchAppointments']
    }),
    setUserUnvisited: mutation<void, ISetUserUnvisitedProps>({
      query: ({ branchId, appointmentId }) => {
        return ({
          url: `appointments/${branchId}/${appointmentId}/unvisited/`,
          method: 'POST',
        });
      },
      invalidatesTags: ['BranchAppointments']
    }),
  }),
});

export const { useSetUserUnvisitedMutation, useSetFinalPriceMutation, useDeleteAppointmentMutation, useUpdateUserAppointmentMutation, useDeleteUserAppointmentMutation, useCreateAppointmentMutation, useGetActiveAppointmentsQuery, useGetLastAppointmentsQuery, useGetBranchAppointmentsQuery, useGetUserAppointmentQuery } = appointmentApi;
