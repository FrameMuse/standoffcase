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
import { ProfileContext } from "../profile"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import { getUserInfo, getUserStats } from "../../app/api/actions"
import useCacheQuery from "../../resources/hooks/useCacheQuery"

export default (props: ViewProps<{ userId: number }>) => {
  const { userId } = props.match.params
  const response = useCacheQuery(getUserStats(userId))
  return (
    <ProfileContext.Provider value={response}>
      <div className="profile">
        <QueryWithCover action={getUserInfo}>
          {({ payload: user }) => (
            <div className="profile__user-and-level">
              <MiniUser user={user} />
              <Level dUser={user} />
            </div>
          )}
        </QueryWithCover>
        <Rewards />
      </div>
      <AnotherProfileBranch userId={userId} />
    </ProfileContext.Provider>
  )
}
