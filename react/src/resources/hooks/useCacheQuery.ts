/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ErrorObject } from "app/components/other/Error";
import { useEffect, useMemo, useRef } from "react";
import { Action, QueryResponse, useQuery } from "react-fetching-library";

let lastPromise: Promise<any> | null = null
let lastEndpoint: Action["endpoint"] | null = null

function useCacheQuery<C = any, T = any>(action: Action<T, C>): QueryResponse<{ error?: ErrorObject } & T> & { loading: boolean, reload: Function } {
  const response = useQuery(action, action.method === "POST")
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
    reload: response.query
  }), [response.loading])
}

export default useCacheQuery
