/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import MiniUser from "../../app/components/other/MiniUser"
import { ViewProps } from "../../resources/interfaces/router"
import Level from "../profile/level"
import AnotherProfileBranch from "./another-branch"
import Rewards from "../profile/rewards"
// SCSS
import "../../assets/scss/views/profile/profile.scss"

export default (props: ViewProps<{ userId: number }>) => {
  const { userId } = props.match.params
  return (
    <main>
      <div className="profile">
        <div className="profile__user-and-level">
          <MiniUser />
          <Level />
        </div>
        <Rewards />
      </div>
      <AnotherProfileBranch />
    </main>
  )
}
