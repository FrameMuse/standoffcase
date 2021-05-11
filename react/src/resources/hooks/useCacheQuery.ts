/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ErrorObject } from "app/components/other/Error";
import { useEffect, useMemo } from "react";
import { Action, QueryResponse, useQuery, UseQueryResponse } from "react-fetching-library";
import { DefaultReducers, useSelector } from "react-redux";

let lastPromise: Promise<any> | null = null
let lastEndpoint: Action["endpoint"] | null = null

export type QueryPayload<T, R extends keyof DefaultReducers = never> = (DefaultReducers[R] | T) & { error: ErrorObject }
function useMutableQuery<T = any, C = any, R extends keyof DefaultReducers = never>(action: Action<T, C>, reducer?: R | undefined): UseQueryResponse<QueryPayload<T, R>> {
  const response = useQuery<QueryPayload<T, R>, C>(action, action.method === "POST")
  const store = useSelector(state => reducer && state[reducer]) as QueryPayload<T, R>

  useEffect(() => {
    if (action.method === "POST") return

    (async () => {
      if (lastEndpoint === action.endpoint) {
        await lastPromise
      }

      lastPromise = response.query()
      lastEndpoint = action.endpoint
    })()
  }, [action.endpoint])

  return useMemo(() => ({
    ...response,
    payload: store ? {
      ...response.payload,
      ...store
    } : response.payload,
  }), [store, response.loading])
}

export default useMutableQuery
