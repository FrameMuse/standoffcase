/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import { NavLink as RouteLink } from 'react-router-dom'
import NewbyMark from '../../app/components/NewbyMark'
import useTranslation from '../../resources/hooks/useTranslation'
import '../../assets/scss/views/navigation.scss'

function Navigation() {
  const translation = useTranslation()
  return (
    <nav className="navigation">
      <div className="navigation__inner">
        <NavLink to="/">{translation.navigation.home}</NavLink>
        <NavLink to="/contracts">{translation.navigation.contracts}</NavLink>
        <NavLink to="/bonuses">{translation.navigation.bonuses}</NavLink>
        <NavLink to="/top">{translation.navigation.top}</NavLink>
        <NavLink to="/fights" newby>{translation.navigation.fights}</NavLink>
        <NavLink to="/faq">{translation.navigation.faq}</NavLink>
        <NavLink to="/battle_pass">{translation.navigation.battle_pass}</NavLink>
      </div>
    </nav>
  )
}

function NavLink(props: { to: string, newby?: boolean, children?: any }) {
  return (
    <RouteLink
      to={{
        pathname: props.to,
        state: {
          referrer: window.location
        }
      }}
      className="navigation__link"
      activeClassName="navigation__link--active"
    >
      {props.children}
      {props.newby && <NewbyMark />}
    </RouteLink>
  )
}

export default Navigation
