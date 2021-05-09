/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/profile/profile.scss"
// STAFF
import { fetchUserProfile, getUserStats } from "../../app/api/actions"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import MiniUser from "../../app/components/other/MiniUser"
import useCacheQuery from "../../resources/hooks/useCacheQuery"
import { ViewProps } from "../../resources/interfaces/router"
import { ProfileContext } from "../profile"
import Rewards from "../profile/rewards"
import Level from "../profile/level"
import AnotherProfileInventory from "./profile-another-inventory"

export default (props: ViewProps<{ userId: number }>) => {
  const { userId } = props.match.params
  const response = useCacheQuery(getUserStats(userId))
  return (
    <ProfileContext.Provider value={response}>
      <div className="profile profile--another">
        <QueryWithCover requireAuth action={fetchUserProfile(userId)}>
          {({ payload }) => (
            <div className="profile__user-and-level">
              <MiniUser user={payload} />
              <Level user={payload} />
            </div>
          )}
        </QueryWithCover>
        <Rewards />
      </div>
      <AnotherProfileInventory userId={userId} />
    </ProfileContext.Provider>
  )
}
