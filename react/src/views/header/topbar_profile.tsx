/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import MiniAccount from "../../app/components/other/MiniAccount"
import MiniProfile from "./MiniProfile"
import ButtonTool from "../../app/components/UI/ButtonTool"

function auth() {
  const url = "https://api.standoff-case.ru/auth/vk"
  const { outerHeight, innerHeight, innerWidth } = window
  // Config
  const width = 500
  // Staff
  const top = outerHeight - innerHeight
  const left = innerWidth - width
  // Execute
  window.open(url, undefined, `resizable=yes, scrollbars=yes, status=no toolbar=no, menubar=no, location=no, width=${width}, height=350, top=${top} left=${left}`);
}

function TopbarProfile() {
  const user = useSelector(state => state.user)

  if (user.authed) {
    return (
      <div className="topbar__section">
        <MiniAccount {...user} />
        <MiniProfile {...user} />
      </div>
    )
  } else {
    return (
      <div className="topbar__section">
        <ButtonTool color="yellow" onClick={auth}>Авторизоваться</ButtonTool>
      </div>
    )
  }
}

export default TopbarProfile