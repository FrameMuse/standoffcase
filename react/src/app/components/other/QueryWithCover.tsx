/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react"
import { Action, QueryResponse } from "react-fetching-library"
import { useSelector } from "react-redux"
import useCacheQuery from "../../../resources/hooks/useCacheQuery"
import AuthRequired from "./AuthRequired"
import Error from "./Error"
import Loader from "./Loader"

interface QueryWithCoverProps<T = any, C = any> {
  deps?: any[]
  action: Action<T, C>
  children: (response: ReturnType<typeof useCacheQuery> & Required<QueryResponse<T>>) => any
}

export function QueryWithCover__UnSafe<C = any, T = any>({ children, action, deps }: QueryWithCoverProps<T, C>) {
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

function QueryWithCover<C = any, T = any>(props: QueryWithCoverProps<T, C> & { requireAuth?: boolean }) {
  if (props.requireAuth) {
    return (
      <AuthRequired>
        <QueryWithCover__UnSafe {...props} />
      </AuthRequired>
    )
  }
  return <QueryWithCover__UnSafe {...props} />
}

export default QueryWithCover
