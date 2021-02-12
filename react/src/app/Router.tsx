/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from "react"
import { memo } from "react"
import { Route as DOMRoute, Switch } from "react-router-dom"
import { RouteFlag, RouterProps, Routes, View } from "../resources/interfaces/router"

function Router(props: RouterProps) {
  const routesKeys = Object.keys(Route.routes)
  // Resolve props promises
  ResolveRouterProps(props)
  // Render routes
  return (
    <Switch>
      {routesKeys.map(routeKey => {
        const route = Route.routes[routeKey]
        const flagsToProps = ResolveRouteFlags(route.flags)
        // Render route view
        return (
          <DOMRoute
            key={"route_" + routeKey}
            path={route.path}
            exact={route.flags.includes("ExactPath")}
            render={props => <route.view {...props} {...flagsToProps} />}
          />
        )
      })}
    </Switch>
  )
}

function ResolveRouterProps(props: RouterProps): boolean {
  if (props.loginByPassword) {
    const access = localStorage.getItem('Access')

    if (props.loginByPassword !== access) {
      const result = window.prompt("Сайт доступен только по паролю. Писать суда @FrameMuse", "Введите пароль:")

      if (result !== props.loginByPassword) {
        return ResolveRouterProps(props)
      }
    }

    localStorage.setItem('Access', props.loginByPassword)
  }

  Route.lazy = props.lazy

  if (process.env.NODE_ENV === 'development') {
    console.log("Router promises resolved!");
  }

  return true
}

function ResolveRouteFlags(flags: RouteFlag[]) {
  
}

export function view(page: string): View {
  try {
    if (Route.lazy) {
      return React.lazy(() => import("../views/" + page))
    } else {
      return require("../views/" + page).default
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      throw error
      throw new Error("RouterError: View " + page + " не найден")
    } return require("../views/" + page).default
  }
}

export class Route {
  public static lazy?: boolean
  public static routes: Routes = {}
  public static path(path: string, view: View, flags: RouteFlag[] = []) {
    if (!(flags instanceof Array) && process.env.NODE_ENV === 'development') {
      throw new Error("RouteError: Флаги должны быть массивом");
    }

    Route.routes[path] = {
      path,
      view,
      flags
    }
  }
}

// Load routes
require("../routes/admin")
require("../routes/origin")

export default memo(Router)
