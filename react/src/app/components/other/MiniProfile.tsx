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

function MiniProfile(props: User) {
  return (
    <div className="mini-profile">
      <div className="mini-profile__icon">
        <BellSVG />
        <Status active={true} />
      </div>
      <div className="mini-profile__image">
        <img src={props.photo} alt="user avatar" className="mini-profile__avatar" />
        <MiniLevel level={props.level} />
        <Link className="ghost" to="/profile" />
      </div>
      <div className="mini-profile__icon">
        <ExitSVG />
      </div>
    </div>
  )
}

export default MiniProfile

