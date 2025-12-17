import { baseApi } from '@store/api/baseApi';

const authApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: builder => ({
    login: builder.mutation({
      query: data => {
        return {
          url: '/user/login',
          method: 'POST',
          body: data,
        };
      },
    }),

    register: builder.mutation({
      query: data => {
        return {
          url: '/user/register',
          method: 'POST',
          body: data,
        };
      },
    }),

    activateUser: builder.mutation({
      query: data => {
        return {
          url: '/user/activate-user',
          method: 'POST',
          body: data,
        };
      },
    }),

    updateProfile: builder.mutation({
      query: data => {
        return {
          url: '/user/update-profile',
          method: 'POST',
          body: data,
        };
      },
      invalidatesTags: ['User'],
    }),

    myProfile: builder.query({
      query: () => {
        return {
          url: '/user/my-profile',
          method: 'GET',
        };
      },
      providesTags: ['User'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useActivateUserMutation,
  useUpdateProfileMutation,
  useMyProfileQuery,
} = authApi;

export default authApi;
