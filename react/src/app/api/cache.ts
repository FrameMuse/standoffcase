/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createCache, QueryResponse } from 'react-fetching-library';

const cacheTime = (process.env.NODE_ENV === "production" ? 20 : 0) * 1000

export const СacheProvider = createCache<QueryResponse<any>>(
  (action) => {
    return action.method === 'GET';
  },
  (response) => {
    return new Date().getTime() - response.timestamp < cacheTime;
  }
)
