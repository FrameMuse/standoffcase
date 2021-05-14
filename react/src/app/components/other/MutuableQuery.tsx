/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { SocketActions } from "app/socket/ClientSocket"
import { useEffect, useMemo } from "react"
import { Action, UseQueryResponse } from "react-fetching-library"
import { DefaultReducers, useSelector } from "react-redux"
import useMutableQuery, { QueryPayload } from "../../../resources/hooks/useCacheQuery"
import Button from "../UI/Button"
import AuthRequired from "./AuthRequired"
import ContentTransition from "./ContentTransition"
import Error from "./Error"
import Loader from "./Loader"

interface MutuableQueryProps<T, C, R extends keyof DefaultReducers = never, G extends UseQueryResponse<QueryPayload<T, R>> = any> {
  deps?: any[]
  action: Action<T, C>
  animated?: boolean
  reducer?: R
  children<Y extends UseQueryResponse<QueryPayload<T, R>>>(response: Y & { payload: {} }): any
}

export function Query__UnSafe<T = any, C = any, R extends keyof DefaultReducers = never, G extends UseQueryResponse<QueryPayload<T, R>> = any>({ children, action, reducer, deps, animated }: MutuableQueryProps<T, C, R, G>) {
  const response = useMutableQuery<T, C, R>(action, reducer)

  useEffect(() => {
    if (deps && !response.loading && response.payload) {
      response.query()
    }
  }, deps)

  const Component = children

  const props = useMemo(() => response.payload && response, [response.payload])

  const PAYLOAD_VALID = Boolean(response.payload)
  return (
    <>
      <ContentTransition disabled={!animated} in={[action, response.payload]}>
        {props && <Component {...props as any} />}
      </ContentTransition>
      {/* <Loader overlap={PAYLOAD_VALID} /> */}
      {response.loading && <Loader overlap={PAYLOAD_VALID} />}
      {response.error && (
        <Error overlap={PAYLOAD_VALID} {...response.payload?.error} onClick={response.query} />
      )}
    </>
  )
}

function MutuableQuery<T = any, C = any, R extends keyof DefaultReducers = never, G = any>(props: MutuableQueryProps<T, C, R> & { requireAuth?: boolean }) {
  if (props.requireAuth) {
    return (
      <AuthRequired>
        <Query__UnSafe<T, C, R> {...props} />
      </AuthRequired>
    )
  }
  return <Query__UnSafe<T, C, R> {...props} />
}

export default MutuableQuery
