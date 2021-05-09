/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ErrorObject } from 'app/components/other/Error';
import { Action as BaseAction, Client, createClient, QueryResponse } from 'react-fetching-library';
import { addNotify } from 'resources/reducers/errors-stack';
import WebStore from '../../resources/stores/store';
import { СacheProvider } from './cache';

export type Action<T extends object = {}> = BaseAction<T & { error?: ErrorObject }>

const requestHostInterceptor = (host: string) => () => async (action: Action) => {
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

function requestErrorHandler(client: Client) {


  return async (action: Action) => action
}

const responseInterceptor = () => async (_action: Action, response: QueryResponse<{ error?: ErrorObject }>) => {

  if (process.env.NODE_ENV === "development") {
    if (response.error) {
      throw response.errorObject
    }
  }

  if (response.error) {
    WebStore.store.dispatch(addNotify(response.errorObject?.name || "unknown", "error"))
  }

  if (response.payload?.error) {
    WebStore.store.dispatch(addNotify(response.payload.error.code, "error"))

    return {
      ...response,
      error: true
    }
  }

  return response
}

export const ClientAPI = createClient({
  // None of the options is required
  requestInterceptors: [requestHostInterceptor('https://api.standoff-case.ru/api'), requestErrorHandler],
  responseInterceptors: [responseInterceptor],
  cacheProvider: СacheProvider,
  // fetch() {

  // },
})
