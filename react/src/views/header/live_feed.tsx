/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../assets/scss/views/live-feed.scss'
// STAFF
import WeaponPreview from '../../app/components/Standoff/WeaponPreview'
import { useSelector } from 'react-redux'

function LiveFeed() {
  const liveFeed = useSelector(state => state.liveFeed)
  return (
    <div className="live-feed">
      <div className="live-feed__header">
        <span className="live-feed__status" />
        <h3 className="live-feed__title">Live-лента</h3>
      </div>
      <div className="live-feed__container">
        {liveFeed.map((drop, key) => (
          <WeaponPreview key={"WeaponPreview_" + key} title={drop.item.name + " " + drop.item.subname} image={"/assets/images/weapon/" + drop.item.id + ".png"} rarity={drop.item.class_name} />
        ))}
      </div>
    </div>
  )
}

export default LiveFeed
