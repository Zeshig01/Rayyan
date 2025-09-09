// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// import { endpoints } from '../../constraints/apiConfig';

// export const predictionApi = createApi({
//   reducerPath: 'predictionApi',
//   baseQuery: fetchBaseQuery({
//     baseUrl: endpoints.predictedGraph,
//     prepareHeaders: (headers, { getState }) => {
//       const token = getState().auth.accessToken;

//       if (token) {
//         headers.set('Authorization', `Bearer ${token}`);
//         console.log('Authorization Header:', headers.get('Authorization'));
//       } else {
//         console.warn('No access token found in Redux store');
//       }

//       return headers;
//     },
//   }),
//   endpoints: (builder) => ({
//     getPredictionData: builder.query({
//       query: ({ coin, timeFrame }) => {
//         const timeFrameMap = {
//           '15m': '15min',
//           '30m': '30min',
//           '1h': '1hour',
//         };
//         return `${timeFrameMap[timeFrame]}/?symbol=${coin}USDT`;
//       },
//     }),
//   }),
// });

// export const { useGetPredictionDataQuery } = predictionApi;

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { endpoints } from '../../constraints/apiConfig';

export const predictionApi = createApi({
  reducerPath: 'predictionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: endpoints.predictedGraph, // Ensure this points to your base URL (e.g., http://127.0.0.1:8000/predict/)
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
    getPredictionData: builder.query({
      query: ({ coin, timeFrame }) => {
        const timeFrameMap = {
          '15m': '15min',
          '30m': '30min',
          '1h': '1hour',
          '1D': '1Day', // Add 1Day mapping
        };
        const mappedTimeFrame = timeFrameMap[timeFrame] || '1Day'; // Default to 1Day if not found
        return {
          url: `${mappedTimeFrame}/`,
          params: { symbol: `${coin}USDT` },
        };
      },
    }),
  }),
});

export const { useGetPredictionDataQuery } = predictionApi;