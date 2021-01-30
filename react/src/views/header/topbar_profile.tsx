/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import MiniAccount from "../../app/components/other/MiniAccount"
import MiniProfile from "../../app/components/other/MiniProfile"
import ButtonTool from "../../app/components/UI/ButtonTool"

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
        <ButtonTool color="yellow" onClick={() => window.location = "https://api.standoff-case.ru/auth/vk" as any}>Авторизоваться</ButtonTool>
      </div>
    )
  }
}

export default TopbarProfile