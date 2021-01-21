/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import MiniAccount from "../../app/components/other/MiniAccount"
import MiniProfile from "../../app/components/other/MiniProfile"

function TopbarProfile() {
  const user = useSelector(state => state.user)
  return (
    <div className="topbar__section">
      <MiniAccount {...user} />
      <MiniProfile {...user} />
    </div>
  )
}

export default TopbarProfile