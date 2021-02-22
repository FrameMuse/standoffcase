/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../assets/scss/views/live-feed.scss'
// IMAGES
import { ReactComponent as PiecesSVG } from "../../assets/svg/shape-bg.svg"
import { ReactComponent as TriangleSVG } from '../../assets/svg/triangle.svg'
// STAFF
import { useSelector } from 'react-redux'
import { WeaponProps } from '../../resources/interfaces/weapon'
import { classWithModifiers, getWeaponImage } from '../../resources/utils'
import TimeAgo from 'timeago-react';
import { register } from 'timeago.js';
// TimeAgo
import Ru from 'timeago.js/lib/lang/ru';
import useTranslation from '../../resources/hooks/useTranslation'
register("ru", Ru)

function LiveFeed() {
  const liveFeed = useSelector(state => state.liveFeed)
  return (
    <div className="live-feed">
      <div className="live-feed__header">
        <span className="live-feed__status" />
        <h2 className="live-feed__title">Live-лента</h2>
      </div>
      <div className="live-feed__container">
        {liveFeed.map((element, index) => (
          <LiveFeedElement key={"live_feed_element_" + index} {...element} />
        ))}
      </div>
    </div>
  )
}

export interface LiveFeedElementProps {
  id: number
  item: WeaponProps
  created_at: string
  user_id: number
}

function LiveFeedElement(props: LiveFeedElementProps) {
  const translation = useTranslation()
  return (
    <div className={classWithModifiers("live-feed-element", [props.item.class_name?.toLowerCase()])}>
      <div className="live-feed-element__pieces" />
      <div className="live-feed-element__inner">
        <div className="live-feed-element__info">
          <p className="live-feed-element__title">
            {props.item.name} - <br />
            {props.item.subname}
          </p>
          <time className="live-feed-element__timeago" dateTime={props.created_at}>
            <TimeAgo
              datetime={props.created_at}
              locale={translation.langCode}
            />
          </time>
        </div>
        <div className="live-feed-element__image">
          <div className="live-feed-element__glow" />
          <div className="live-feed-element__triangle">
            <TriangleSVG />
          </div>
          <img src={getWeaponImage(props.item.id)} alt="weapon" className="live-feed-element__weapon-image"/>
        </div>
      </div>
    </div>
  )
}

export default LiveFeed
