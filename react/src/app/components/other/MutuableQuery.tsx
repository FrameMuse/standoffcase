/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action } from "app/api/client"
import { SocketActions } from "app/socket/ClientSocket"
import { createContext, lazy, memo, Suspense, useContext, useEffect, useMemo, useRef } from "react"
import { useQuery, UseQueryResponse } from "react-fetching-library"
import { DefaultReducers, useSelector } from "react-redux"
import useMutableQuery, { QueryPayload } from "../../../resources/hooks/useCacheQuery"
import Button from "../UI/Button"
import AuthRequired from "./AuthRequired"
import ContentTransition from "./ContentTransition"
import Error from "./Error"
import Loader from "./Loader"

interface MutuableQueryProps<T, C, R extends keyof DefaultReducers = never, G extends UseQueryResponse<QueryPayload<T, R>> = any> {
  deps?: any[]
  action: Action<T>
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

  const content = useMemo(() => (
    <Component {...response as any} />
  ), [response.payload, response.loading])



  const PAYLOAD_VALID = Boolean(response.payload)
  return (
    <>
      <ContentTransition disabled={!animated} in={[response.payload]}>
        {response.payload && !response.loading && content}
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

type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>
export type QueryContextResponse<A extends Action> = RequiredBy<UseQueryResponse<A extends Action<infer T> ? T : never>, "payload">
export const QueryContext = createContext<UseQueryResponse<any>>({
  error: false,
  loading: true,
  abort: () => { },
  reset: () => { },
  query: () => new Promise(() => { }),
})

export function QueryProvider(props: { action: Action; initFetch?: boolean; children: any; }) {
  const response = useQuery(props.action, props.initFetch)
  const PAYLOAD_VALID = Boolean(response.payload)
  Object.seal(response)
  Object.freeze(response)
  return (
    <>
      <ContentTransition disabled={true} in={[response.payload]}>
        <QueryContext.Provider value={response}>
          {PAYLOAD_VALID && !response.error && props.children}
        </QueryContext.Provider>
      </ContentTransition>
      {response.loading && <Loader overlap={PAYLOAD_VALID} />}
      {response.error && (
        <Error overlap={PAYLOAD_VALID} {...response.payload?.error} onClick={response.query} />
      )}
    </>
  )
}

export function QueryCunsume<A extends Action = any>(props: { children: (response: QueryContextResponse<A>) => any }) {
  const response = useContextQuery<A>()
  return props.children(response)
}

export function useContextQuery<A extends Action = any>(): QueryContextResponse<A> {
  const response = useContext(QueryContext)
  // @ts-expect-error
  return response
}

export default MutuableQuery
