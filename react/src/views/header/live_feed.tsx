/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import WeaponPreview from '../../app/components/Standoff/WeaponPreview'
import { WeaponPreviewProps } from '../../resources/interfaces/weapon'
// SCSS
import '../../assets/scss/views/live-feed.scss'

const TestWeaponPreviewProps: WeaponPreviewProps = {
  title: "Frost Wyrm",
  image: "/assets/images/Frost-Wyrm.png",
  rarity: "common"
}

function LiveFeed() {
  return (
    <div className="live-feed">
      <div className="live-feed__header">
        <span className="live-feed__status" />
        <h3 className="live-feed__title">Live-лента</h3>
      </div>
      <div className="live-feed__container">
        {[...Array(20)].map((_, key) => (
          <WeaponPreview key={"WeaponPreview_" + key} {...TestWeaponPreviewProps} />
        ))}
      </div>
    </div>
  )
}

export default LiveFeed
