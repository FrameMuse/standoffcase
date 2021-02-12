/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react"
import { Action, QueryResponse } from "react-fetching-library"
import useCacheQuery from "../../../resources/hooks/useCacheQuery"
import Error from "./Error"
import Loader from "./Loader"

function QueryWithCover<C = any, T = any>({ deps, action, children }: { deps?: any[], action: Action<T, C>, children: (response: ReturnType<typeof useCacheQuery> & Required<QueryResponse<T>>) => any }) {
  const response = useCacheQuery(action)

  useEffect(() => {
    if (deps && !response.loading && response.payload) {
      response.reload()
    }
  }, deps)

  if (response.loading) {
    // return null
    return <Loader />
  }

  if (response.error || !response.payload) {
    // return null
    return <Error code={response.payload?.error} onClick={() => response.reload()} />
  }  

  return children(response as Required<typeof response>)
}

export default QueryWithCover
