/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action, createClient } from 'react-fetching-library';
import { СacheProvider } from './cache';

export const requestHostInterceptor = (host: string) => (client: any) => async (action: Action) => {
  return {
    ...action,
    endpoint: `${host}${action.endpoint}`,
  }
}

export const ClientAPI = createClient({
  // None of the options is required
  requestInterceptors: [requestHostInterceptor('http://casetestttt.api.super-guard.ru/api')],
  responseInterceptors: [],
  cacheProvider: СacheProvider,
  // fetch() {
  //   console.log(arguments)
  // },
})