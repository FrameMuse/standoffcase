/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { RouteComponentProps } from "react-router-dom"

interface StaticContext {
  statusCode?: number;
}

export type View = ((props: any) => JSX.Element) | React.LazyExoticComponent<React.ComponentType<any>>
export type ViewProps<Params = {}> = RouteComponentProps<Params, StaticContext, unknown>

export type RouteFlag = "AuthedOnly" | "ExactPath" | "SendSession"
export type Routes = Record<string, Route>

export interface RouterProps {
  lazy?: boolean
  loginByPassword?: string
}

export interface Route {
  path: string | string[],
  view: View,
  flags: RouteFlag[]
  // ...
}
