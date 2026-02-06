import { baseQuery, getPostQuery } from './extras';
import { createApi } from '@reduxjs/toolkit/query/react';

export const clientApi = createApi({
  reducerPath: 'client/api',
  baseQuery,
  tagTypes: ['User', 'Notifications'],
  endpoints: ({ mutation, query }) => ({
    sendCode: mutation<void, ICommonMutation<ISendCodeBody>>({
      query: (a) => getPostQuery('users/phone/', a),
    }),
    verifyCode: mutation<void, ICommonMutation<IVerifyCodeBody>>({
      query: (a) => getPostQuery('users/verify-code/', a),
    }),
    login: mutation<ISuccessAuthResponse, ICommonMutation<ILoginBody>>({
      query: (a) => getPostQuery('users/login/', a),
    }),
    loginByPassword: mutation<ISuccessAuthResponse, ICommonMutation<ILoginByPasswordBody>>({
      query: (a) => getPostQuery('users/login-by-password/', a),
    }),
    signUp: mutation<ISuccessAuthResponse, ICommonMutation<ISignUpBody>>({
      query: (a) => getPostQuery('users/sign-up/', a),
    }),
    changePassword: mutation<ISuccessAuthResponse, ICommonMutation<IChangePasswordBody>>({
      query: (a) => getPostQuery('users/password/', a),
    }),
    getMe: query<IClientInfo, void>({
      query: () => 'users/user/',
      providesTags: ['User'],
    }),
    getClientInfo: query<IClientInfo, number>({
      query: (id) => `users/info/${id}/`,
    }),
    getClientNotifications: query<INotifications, number | undefined>({
      query: (page) => ({
        url: `users/notifications/`,
        params: { page }
      }),
      providesTags: ['Notifications']
    }),
    getCheckedClientNotifications: query<INotifications, number | undefined>({
      query: (page) => ({
        url: `users/notifications/checked-notifications/`,
        params: { page }
      }),
      providesTags: ['Notifications']
    }),
    getUncheckedClientNotifications: query<INotifications, number | undefined>({
      query: (page) => ({
        url: `users/notifications/unchecked-notifications/`,
        params: { page }

      }),
      providesTags: ['Notifications']
    }),
    checkClientNotification: mutation<INotification, ICommonMutation<FormData>>({
      query: ({ body }) => ({
        url: 'users/notifications/checked-notifications/',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Notifications']
    }),
    restorePassword: mutation<void, IRestorePasswordProps>({
      query: (body) => ({
        url: 'users/restore-password/',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Notifications']
    }),
    logout: mutation<IClientInfo, void>({
      query: () => getPostQuery('users/logout/'),
      invalidatesTags: ['User']
    }),
    updateUserInfo: mutation<void, FormData>({
      query: (body) => {
        return ({
          url: 'users/edit/',
          method: 'PATCH',
          body
        });
      },
      invalidatesTags: ['User']
    }),
    retrieveUser: query<IRetrieveUser, string>({
      query: phone_number => {
        return ({
          url: 'users/retrieve/',
          method: 'GET',
          params: { phone_number }
        });
      },
    }),
  }),
});

export const { useRestorePasswordMutation, useChangePasswordMutation, useGetCheckedClientNotificationsQuery, useRetrieveUserQuery, useUpdateUserInfoMutation, useCheckClientNotificationMutation, useGetUncheckedClientNotificationsQuery, useGetClientInfoQuery, useSendCodeMutation, useVerifyCodeMutation, useLoginMutation, useLoginByPasswordMutation, useSignUpMutation, } = clientApi;
