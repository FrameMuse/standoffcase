/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import LangSelector from '../../app/components/LangSelector'
import Logo from '../../app/components/Logo'

function Topbar() {  
  return (
    <div className="topbar">
      <Logo />
      <LangSelector />
    </div>
  )
}

export default Topbar
