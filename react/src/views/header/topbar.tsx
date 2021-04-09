/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import LangSelector from '../../app/components/UI/LangSelector'
import Logo from '../../app/components/UI/Logo'
import TopbarProfile from './topbar_profile'
// SCSS
import '../../assets/scss/views/topbar.scss'
import Tumbler from 'app/components/UI/Tumbler'
import { QuestionMark } from 'views/wheel'
import Hint from 'app/components/UI/Hint'
import { useDispatch } from 'react-redux'
import { switchMode } from 'resources/reducers/modes'

function Topbar() {
  const dispatch = useDispatch()
  return (
    <div className="topbar">
      <div className="topbar__section">
        <Logo />
        <LangSelector />
        <div className="topbar-demo">
          <Tumbler type="1" onChange={state => dispatch(switchMode("demo", Boolean(state)))} />
          <span className="topbar-demo__text">Демо-режим</span>
          <QuestionMark />
          <Hint y="4em" bottom>
            <p>
              Ну чё не понятного, ДЕМО ЭТО
            </p>
          </Hint>
        </div>
      </div>
      <TopbarProfile />
    </div>
  )
}

export default Topbar
