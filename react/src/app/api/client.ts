/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action, createClient } from 'react-fetching-library';
import { СacheProvider } from './cache';

export const requestHostInterceptor = (host: string) => (client: any) => async (action: Action) => {
  return {
    ...action,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    referrer: window.location.hostname,
    credentials: "include",
    endpoint: `${host}${action.endpoint}`,
  } as Action
}

export const ClientAPI = createClient({
  // None of the options is required
  requestInterceptors: [requestHostInterceptor('https://api.standoff-case.ru/api')],
  responseInterceptors: [],
  cacheProvider: СacheProvider,
  // fetch() {
  //   console.log(arguments)
  // },
})