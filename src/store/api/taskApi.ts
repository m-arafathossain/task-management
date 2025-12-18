import { baseApi } from '@store/api/baseApi';

const taskApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: builder => ({
    createTask: builder.mutation({
      query: data => {
        return {
          url: '/task/create-task',
          method: 'POST',
          body: data,
        };
      },
      invalidatesTags: ['Task'],
    }),

    getTask: builder.query({
      query: id => {
        return {
          url: `/task/get-task/${id}`,
          method: 'GET',
        };
      },
    }),

    getAllTask: builder.query({
      query: () => {
        return {
          url: '/task/get-all-task',
          method: 'GET',
        };
      },
      providesTags: ['Task'],
    }),

    deleteTask: builder.mutation({
      query: id => {
        return {
          url: `/task/delete-task/${id}`,
          method: 'DELETE',
        };
      },
      invalidatesTags: ['Task'],
    }),
  }),
});

export const { useCreateTaskMutation, useGetTaskQuery, useGetAllTaskQuery, useDeleteTaskMutation } =
  taskApi;

export default taskApi;
