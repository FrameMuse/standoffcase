/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/profile/profile.scss"
// STAFF
import MiniUser from "../../app/components/other/MiniUser"
import { ViewProps } from "../../resources/interfaces/router"
import Level from "./level"
import ProfileBranch from "./branch"
import Rewards from "./rewards"
import { createContext } from "react"
import { getUserStats } from "../../app/api/actions"
import useMutableQuery from "../../resources/hooks/useCacheQuery"
import { UserRewardsRequest } from "../../app/api/requests"
import { QueryResponse } from "react-fetching-library"
import { useSelector } from "react-redux"
import AuthRequired from "app/components/other/AuthRequired"
import FrequentQuestions from "views/support/FrequentQuestions"

export const ProfileContext = createContext<QueryResponse<UserRewardsRequest> & { loading: boolean }>({ error: false, loading: true })

export default () => {
  return (
    <AuthRequired>
      <Profile />
      <section className="section section--1">
        <FrequentQuestions defaultQuestion="cases" />
      </section>
    </AuthRequired>
  )
}

function Profile() {
  const user = useSelector(state => state.user)
  const response = useMutableQuery(getUserStats(user.id))
  return (
    <ProfileContext.Provider value={response}>
      <section className="section section--emphasize">
        <div className="profile">
          <div className="profile__user-and-level">
            <MiniUser />
            <Level />
          </div>
          <Rewards />
        </div>
      </section>
      <section className="section">
        <ProfileBranch />
      </section>
    </ProfileContext.Provider>
  )
}
