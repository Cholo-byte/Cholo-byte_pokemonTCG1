import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.pokemontcg.io/v2/',
  }),
  endpoints: (builder) => ({
    getCards: builder.query({
      query: (name = '') =>
        name
          ? `cards?q=name:${name}*&pageSize=20`
          : 'cards?pageSize=20',
    }),
  }),
});

export const { useGetCardsQuery } = pokemonApi;