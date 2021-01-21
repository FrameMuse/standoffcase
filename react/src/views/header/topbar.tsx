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
