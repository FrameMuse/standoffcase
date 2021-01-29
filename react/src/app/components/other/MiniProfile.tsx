/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Status from "../UI/Status"
import { User } from "../../../resources/interfaces/user"
import { MiniLevel } from "./MiniUser"
// SCSS
import "../../../assets/scss/components/mini-profile.scss"
// SVG
import { ReactComponent as BellSVG } from "../../../assets/svg/bell.svg"
import { ReactComponent as ExitSVG } from "../../../assets/svg/exit.svg"
import { Link } from "react-router-dom"

function MiniProfile(user: User) {
  return (
    <div className="mini-profile">
      <div className="mini-profile__icon">
        <BellSVG />
        <Status active={true} />
      </div>
      <div className="mini-profile__image">
        <img src={user.photo} alt="user avatar" className="mini-profile__avatar" />
        <MiniLevel level={user.lvl} />
        <Link className="ghost" to="/profile" />
      </div>
      <div className="mini-profile__icon" onClick={() => window.location = "https://api.standoff-case.ru/auth/logout" as any}>
        <ExitSVG />
      </div>
    </div>
  )
}

export default MiniProfile

