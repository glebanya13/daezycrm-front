import { baseQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const employeeApi = createApi({
  reducerPath: 'employee/api',
  baseQuery,
  tagTypes: ['Employees', 'Employee'],
  endpoints: ({ query, mutation }) => ({
    getEmployees: query<IEmployee[], IGetEmployeesParams>({
      query: ({ branchId, service_id }) => ({
        url: `employees/${branchId}/`,
        params: service_id ? { service_id } : undefined,
      }),
      providesTags: ['Employees']
    }),
    getEmployee: query<IEmployee, IGetEmployeeParams>({
      query: ({ branchId, employeeId }) => `employees/${branchId}/${employeeId}`,
      providesTags: ['Employee']
    }),
    createEmployee: mutation<IEmployee, ICreateEmployeeBody>({
      query: ({ body, branchId }) => {
        return ({
          url: `employees/${branchId}/`,
          method: 'POST',
          body
        });
      },
      invalidatesTags: ['Employees']
    }),
    deleteEmployee: mutation<void, IDeleteEmployeeProps>({
      query: ({ branchId, employeeId }) => {
        return ({
          url: `employees/${branchId}/${employeeId}/`,
          method: 'DELETE',
        });
      },
      invalidatesTags: ['Employees']
    }),
    updateEmployee: mutation<IEmployee, IUpdateEmployeeProps>({
      query: ({ body, branchId, employeeId }) => {
        return ({
          url: `employees/${branchId}/${employeeId}/`,
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['Employees', 'Employee']
    }),
  }),
});

export const { useGetEmployeesQuery, useGetEmployeeQuery, useCreateEmployeeMutation, useDeleteEmployeeMutation, useUpdateEmployeeMutation } = employeeApi;
