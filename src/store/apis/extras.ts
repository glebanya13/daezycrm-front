import { FetchArgs, fetchBaseQuery } from '@reduxjs/toolkit/dist/query';
import { RootState } from '..';

// export const API_URL = 'http://192.168.1.109:8000/api/v1/';
export const API_URL = 'https://daezycrm.ru/api/v1';

const baseUrl = import.meta.env.VITE_API_URL;

if (!baseUrl) throw new Error("Server URL not set");

export const baseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).client.token;
    if (token) headers.set('authorization', `Token ${token}`);
    return headers;
  },
});

export const getPostQuery = (url: string, args?: ICommonMutation<unknown>): string | FetchArgs => {
  return {
    url,
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: args ? JSON.stringify(args.body) : undefined,
  };
};
