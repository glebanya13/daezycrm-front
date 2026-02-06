import { baseQuery, getPostQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const companyApi = createApi({
  reducerPath: 'company/api',
  baseQuery,
  tagTypes: ['Links', 'Info', 'Branches'],
  endpoints: ({ query, mutation }) => ({
    getAllCompanies: query<ICompany[], void>({
      query: () => 'companies/',
    }),
    getCompany: query<ICompany, IGetCompanyParams>({
      query: ({ companyId }) => `companies/${companyId}/`,
      providesTags: ['Links', 'Info']
    }),
    getCompanyBySlug: query<ICompany, IGetCompanyBySlugParams>({
      query: ({ slug }) => ({
        url: 'companies/',
        params: { slug }
      }),
      providesTags: ['Links', 'Info']
    }),
    getCompanyBranches: query<ICompanyBranch[], IGetCompanyBranchesParams>({
      query: ({ companyId }) => `companies/${companyId}/branches/`,
      providesTags: ['Branches']
    }),
    getCompanyBranch: query<ICompanyBranch, IGetCompanyBranchParams>({
      query: ({ companyId, branchId }) => `companies/${companyId}/branches/${branchId}/`,
    }),
    initCompany: mutation<ICompanyBranch, IInitCompanyBody>({
      query: ({ body }) => ({
        url: 'companies/',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Info']
    }),
    updateCompany: mutation<void, IUpdateCompanyBody>({
      query: ({ body, companyId }) => {
        return ({
          url: `companies/${companyId}/`,
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['Info']
    }),
    deleteCompanyLink: mutation<void, IDeleteCompanyLinkProps>({
      query: ({ companyId, linkId }) => ({
        url: `companies/${companyId}/links/${linkId}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Links']
    }),
    addCompanyLink: mutation<void, IAddCompanyLinkMutation>({
      query: (args) => getPostQuery(`companies/${args.companyId}/links/`, args),
      invalidatesTags: ['Links']
    }),
    createCompanyBranch: mutation<void, ICreateCompanyBranchMutation>({
      query: (args) => getPostQuery(`companies/${args.companyId}/branches/`, args),
      invalidatesTags: ['Info']
    }),
    updateCompanyBranch: mutation<void, IUpdateCompanyBrunchProps>({
      query: ({ body, companyId, brunchId }) => {
        return ({
          url: `companies/${companyId}/branches/${brunchId}/`,
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['Info', 'Branches']
    }),
    deleteCompanyBranch: mutation<void, IDeleteCompanyBrunchProps>({
      query: ({ companyId, brunchId }) => ({
        url: `companies/${companyId}/branches/${brunchId}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Info']
    }),
    uploadClients: mutation<void, IUploadClientsProps>({
      query: ({ companyId, body }) => {
        return ({
          url: `companies/${companyId}/clients/`,
          method: 'POST',
          body
        });
      },
    }),
    uploadCompanyPhoto: mutation<void, IUploadPhotoProps>({
      query: ({ companyId, body }) => {
        return ({
          url: `companies/${companyId}/gallery-photos/`,
          method: 'POST',
          body
        });
      },
      invalidatesTags: ['Info']
    }),
    deleteCompanyPhoto: mutation<void, IDeletePhotoProps>({
      query: ({ companyId, photoId }) => {
        return ({
          url: `companies/${companyId}/gallery-photos/${photoId}/`,
          method: 'DELETE',
        });
      },
      invalidatesTags: ['Info']
    }),
    getClients: query<Blob, IDownloadClientsProps>({
      query: ({ companyId }) => ({ url: `companies/${companyId}/clients/`, responseHandler: (res) => res.blob() }),
    }),
    sendDesignRequest: mutation<void, ISendDesignRequestMutation>({
      query: (args) => getPostQuery('companies/1/design-request/', args),
    }),
  })
});

export const { useGetCompanyBySlugQuery, useDeleteCompanyPhotoMutation, useUploadCompanyPhotoMutation, useGetAllCompaniesQuery, useDeleteCompanyBranchMutation, useUpdateCompanyBranchMutation, useUploadClientsMutation, useLazyGetClientsQuery, useSendDesignRequestMutation,
  useGetCompanyBranchesQuery, useCreateCompanyBranchMutation, useGetCompanyBranchQuery, useGetCompanyQuery, useDeleteCompanyLinkMutation, useAddCompanyLinkMutation, useInitCompanyMutation, useUpdateCompanyMutation } = companyApi;
