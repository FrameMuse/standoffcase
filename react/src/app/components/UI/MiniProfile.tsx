/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Status from "./Status"
import { User } from "../../../resources/interfaces/user"
// SCSS
import "../../../assets/scss/components/mini-profile.scss"
// SVG
import { ReactComponent as BellSVG } from "../../../assets/svg/bell.svg"
import { ReactComponent as ExitSVG } from "../../../assets/svg/exit.svg"

function MiniProfile(props: { user: User }) {
  return (
    <div className="mini-profile">
      <div className="mini-profile__icon">
        <BellSVG />
        <Status active={true} />
      </div>
      <img src={props.user.photo} alt="user avatar" className="mini-profile__avatar"/>
      <div className="mini-profile__icon">
        <ExitSVG />
      </div>
    </div>
  )
}

export default MiniProfile

