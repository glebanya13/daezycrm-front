import { baseQuery, getPostQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const serviceApi = createApi({
  reducerPath: 'service/api',
  baseQuery,
  tagTypes: ['Services'],
  endpoints: ({ query, mutation }) => ({
    getServices: query<IServices, IGetServicesParams>({
      query: ({ branchId }) => `services/${branchId}/`,
      providesTags: ['Services']
    }),
    createServices: mutation<IService, ICreateServiceBody>({
      query: (args) => getPostQuery(`services/${args.branchId}/`, args),
      invalidatesTags: ['Services']
    }),
    createServiceGroup: mutation<void, ICreateServiceGroupParams>({
      query: ({ branchId, services, title }) => {
        return ({
          url: `services/${branchId}/service-group/`,
          method: 'POST',
          body: { services, title }
        });
      },
      invalidatesTags: ['Services']
    }),
    updateServiceGroup: mutation<void, IUpdateServiceGroupParams>({
      query: ({ branchId, services, title, id }) => {
        return ({
          url: `services/${branchId}/${id}/service-group/`,
          method: 'PUT',
          body: { services, title }
        });
      },
      invalidatesTags: ['Services']
    }),
    deleteServiceGroup: mutation<void, IDeleteServiceGroupParams>({
      query: ({ branchId, id }) => {
        return ({
          url: `services/${branchId}/${id}/service-group/`,
          method: 'DELETE',
        });
      },
      invalidatesTags: ['Services']
    }),
    createSuperGroup: mutation<void, ICreateSuperGroupParams>({
      query: ({ branchId, groups, title }) => {
        return ({
          url: `services/${branchId}/groups/`,
          method: 'POST',
          body: { groups, title }
        });
      },
      invalidatesTags: ['Services']
    }),
    updateSuperGroup: mutation<void, IUpdateSuperGroupParams>({
      query: ({ branchId, groups, title, id }) => {
        return ({
          url: `services/${branchId}/${id}/groups/`,
          method: 'PUT',
          body: { groups, title }
        });
      },
      invalidatesTags: ['Services']
    }),
    deleteSuperGroup: mutation<void, IDeleteSuperGroupParams>({
      query: ({ branchId, id }) => {
        return ({
          url: `services/${branchId}/${id}/groups/`,
          method: 'DELETE',
        });
      },
      invalidatesTags: ['Services']
    }),
    deleteServices: mutation<void, IDeleteServicesParams>({
      query: ({ branchId, serviceId }) => {
        return ({
          url: `services/${branchId}/${serviceId}/`,
          method: 'DELETE',
        });
      },
      invalidatesTags: ['Services']
    }),
    updateService: mutation<void, IUpdateServicesParams>({
      query: ({ branchId, serviceId, body }) => {
        return ({
          url: `services/${branchId}/${serviceId}/`,
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['Services']
    }),
  }),
});

export const { useUpdateSuperGroupMutation, useDeleteSuperGroupMutation, useDeleteServiceGroupMutation, useUpdateServiceGroupMutation, useCreateSuperGroupMutation, useGetServicesQuery, useCreateServiceGroupMutation, useUpdateServiceMutation, useCreateServicesMutation, useDeleteServicesMutation } = serviceApi;
