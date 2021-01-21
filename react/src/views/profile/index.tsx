/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import MiniUser from "../../app/components/other/MiniUser"
import { ViewProps } from "../../resources/interfaces/router"
import Level from "./level"
import ProfileBranch from "./branch"
import Rewards from "./rewards"
// SCSS
import "../../assets/scss/views/profile/profile.scss"

export default (props: ViewProps) => {
  return (
    <main>
      <div className="profile">
        <div className="profile__user-and-level">
          <MiniUser />
          <Level />
        </div>
        <Rewards />
      </div>
      <ProfileBranch />
    </main>
  )
}
