import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

import type { RootState } from '@store/index';
import { resetAuth } from '@store/slices/authSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://172.252.13.92:8052',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});

const baseQueryWithTimeoutAndAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 60_000);

  const result = await baseQuery(typeof args === 'string' ? { url: args } : args, api, {
    ...extraOptions,
    signal: controller.signal,
  });

  clearTimeout(timeoutId);

  if (result.error?.status === 401) {
    api.dispatch(resetAuth());
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithTimeoutAndAuth,
  tagTypes: ['User', 'Task'],
  endpoints: () => ({}),
});
