/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import MiniAccount from "../../app/components/UI/MiniAccount"
import MiniProfile from "../../app/components/UI/MiniProfile"

function TopbarProfile(props: {  }) {
  const user = useSelector(state => state.user)
  return (
    <div className="topbar__section">
      <MiniAccount user={user} />
      <MiniProfile user={user} />
    </div>
  )
}

export default TopbarProfile