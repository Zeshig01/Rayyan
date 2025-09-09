import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { endpoints } from '../../constraints/apiConfig';
export const activeApi = createApi({
    reducerPath: 'activeApi',
    baseQuery: fetchBaseQuery({
        baseUrl: endpoints.getActiveStatus,
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.accessToken;
      
            if (token) {
              headers.set('Authorization', `Bearer ${token}`);
              console.log('Authorization Header:', headers.get('Authorization'));
            } else {
              console.warn('No access token found in Redux store');
            }
      
            return headers;
          },
        }),
    endpoints: (builder) => ({
        getStatus: builder.query({
            query: () => "", 
        })
    }) 
});

export const { useGetStatusQuery } = activeApi;