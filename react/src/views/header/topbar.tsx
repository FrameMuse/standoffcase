/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import LangSelector from '../../app/components/UI/LangSelector'
import Logo from '../../app/components/UI/Logo'
// SCSS
import '../../assets/scss/views/topbar.scss'
import TopbarProfile from './topbar_profile'

function Topbar() {  
  return (
    <div className="topbar">
      <div className="topbar__section">
        <Logo />
        <LangSelector />
      </div>
      <TopbarProfile />
    </div>
  )
}

export default Topbar
