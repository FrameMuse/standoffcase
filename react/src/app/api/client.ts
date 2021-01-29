/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action, Client, createClient, QueryResponse } from 'react-fetching-library';
import ErrorMessagePopup from '../components/popup/ErrorMessagePopup';
import Popup from '../controllers/Popup';
import { СacheProvider } from './cache';

export const requestHostInterceptor = (host: string) => (client: Client) => async (action: Action) => {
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

export const responseInterceptor = (client: Client) => async (action: Action, response: QueryResponse) => {
  
  if (process.env.NODE_ENV === "development") {
    if (response.error) {
      throw response.errorObject
    }
  }

  if (response.payload.error) {
    return {
      ...response,
      ...response.payload.error,
      error: true
    }
  }

  if (response.payload.text_error) {

    Popup.open(ErrorMessagePopup, {
      title: "Временная ошибка",
      ...response.payload
    })

    return {
      ...response,
      error: true
    }
  }

  // console.log(response, "asdd");
  

  return response
}

export const ClientAPI = createClient({
  // None of the options is required
  requestInterceptors: [requestHostInterceptor('https://api.standoff-case.ru/api')],
  responseInterceptors: [responseInterceptor],
  cacheProvider: СacheProvider,
  // fetch() {
  //   console.log(arguments)
  // },
})
