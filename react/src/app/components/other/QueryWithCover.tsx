/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { CSSProperties, useEffect, useMemo, useRef, useState } from "react"
import { Action, QueryResponse } from "react-fetching-library"
import { classWithModifiers } from "resources/utils"
import useCacheQuery from "../../../resources/hooks/useCacheQuery"
import AuthRequired from "./AuthRequired"
import Error from "./Error"
import Loader from "./Loader"

interface QueryWithCoverProps<T = any, C = any> {
  deps?: any[]
  action: Action<T, C>
  animated?: boolean
  children: (response: ReturnType<typeof useCacheQuery> & Required<QueryResponse<T>>) => any
}

export function QueryWithCover__UnSafe<C = any, T = any>({ children, action, deps, animated }: QueryWithCoverProps<T, C>) {
  const response = useCacheQuery(action)

  useEffect(() => {
    if (deps && !response.loading && response.payload) {
      response.reload()
    }
  }, deps)

  const content = useMemo(() => (
    response.payload && children(response as Required<typeof response>)
  ), [response.payload])

  const PAYLOAD_VALID = Boolean(response.payload)
  return (
    <>
      <ContentTransition disabled={!animated} in={[response.payload]}>
        {content}
      </ContentTransition>
      {response.loading && <Loader overlap={PAYLOAD_VALID} />}
      {response.error && (
        <Error overlap={PAYLOAD_VALID} {...response.payload?.error} onClick={() => response.reload()} />
      )}
    </>
  )
}

function ContentTransition(props: { in?: any[]; disabled?: boolean; className?: string; style?: CSSProperties; speed?: string; children: any }) {
  const [height, setHeight] = useState<number | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (contentRef.current) {
      const firstChild = contentRef.current.firstChild as HTMLElement | null

      if (firstChild) {
        setHeight(firstChild.offsetHeight)
      }
    }
  }, [props.in])

  if (props.disabled) {
    return props.children || null
  }

  return (
    <div className={classWithModifiers("content-transition", [props.in && "entered"])} style={{ ...props.style, "--height": `${height}px`, "--speed": props.speed }} ref={contentRef}>
      <div className="content-transition__container">
        {props.children}
      </div>
    </div>
  )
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
