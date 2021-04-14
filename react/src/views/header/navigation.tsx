/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import { NavLink as RouteLink } from 'react-router-dom'
import NewbyMark from '../../app/components/UI/NewbyMark'
import useTranslation from '../../resources/hooks/useTranslation'
import Icon from '../../app/components/UI/Icon'
// SCSS
import '../../assets/scss/views/navigation.scss'

function Navigation() {
  const navigation = useTranslation(trans => trans.header.topbar.navigation)
  return (
    <nav className="navigation">
      <div className="navigation__inner">
        <NavLink to="/" exact>{navigation.home}</NavLink>
        <NavLink to="/contract">{navigation.contract}</NavLink>
        <NavLink to="/upgrade">{navigation.upgrade}</NavLink>
        <NavLink to="/bonuses">{navigation.bonuses}</NavLink>
        <NavLink to="/top">{navigation.top}</NavLink>
        <NavLink to="/battles" newby>{navigation.battles}</NavLink>
        <NavLink to="/support">{navigation.support}</NavLink>
        {process.env.NODE_ENV === "development" && <NavLink to="/errors" newby>ERRORS</NavLink>}
        <NavLink to="/battle_pass">{navigation.battle_pass}</NavLink>
      </div>
    </nav>
  )
}

function NavLink(props: { to: string, newby?: boolean, exact?: boolean, icon?: string, children?: any }) {
  return (
    <RouteLink
      to={{
        pathname: props.to,
        state: {
          // referrer: window.location
        }
      }}
      exact={props.exact}
      className="navigation__link"
      activeClassName="navigation__link--active"
    >
      {props.icon && <Icon name={props.icon} />}
      {props.children}
      {props.newby && <NewbyMark />}
    </RouteLink>
  )
}

export default Navigation
