import { baseQuery, getPostQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const scheduleApi = createApi({
  reducerPath: 'schedule/api',
  baseQuery,
  tagTypes: ['Schedules'],
  endpoints: ({ query, mutation }) => ({
    getBrunchSchedules: query<{ id: number; short_title: string; }[], IGetBrunchSchedulesParams>({
      query: ({ branchId }) => `schedules/${branchId}/`,
      providesTags: ['Schedules']
    }),
    getBrunchSchedule: query<ISchedule, IGetBrunchScheduleParams>({
      query: ({ branchId, scheduleId }) => `schedules/${branchId}/${scheduleId}/`,
      keepUnusedDataFor: 0
    }),
    getAppointmentSchedule: query<IAppointmentSchedule, IGetAppointmentScheduleParams>({
      query: ({ branchId, scheduleId }) => `schedules/${branchId}/${scheduleId}/appointment-info/`,
    }),
    getAvailableTimes: query<string[], IGetAvailableTimesProps>({
      query: ({ branchId, date, employeeId, serviceId }) => `schedules/${branchId}/available-times/?employee_id=${employeeId}&service_id=${serviceId}&date=${date.format('MM-DD-YYYY')}`,
      transformResponse: (res: any) => res.times
    }),
    createSchedule: mutation<any, ICreateScheduleBody>({
      query: (a) => getPostQuery(`schedules/${a.branchId}/`, a),
      invalidatesTags: ['Schedules']
    }),
    updateSchedule: mutation<void, IUpdateScheduleBody>({
      query: ({ branchId, scheduleId, body }) => ({
        url: `schedules/${branchId}/${scheduleId}/`,
        method: 'PATCH',
        body
      }),
      invalidatesTags: ['Schedules']
    }),
    deleteAppointmentSchedule: mutation<void, IGetAppointmentScheduleParams>({
      query: ({ branchId, scheduleId }) => ({
        url: `schedules/${branchId}/${scheduleId}/`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Schedules']
    }),
  }),
});

export const { useUpdateScheduleMutation, useGetAppointmentScheduleQuery, useLazyGetBrunchScheduleQuery, useGetBrunchScheduleQuery, useLazyGetAvailableTimesQuery, useCreateScheduleMutation, useGetBrunchSchedulesQuery, useDeleteAppointmentScheduleMutation, } = scheduleApi;
