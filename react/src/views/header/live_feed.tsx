/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../assets/scss/views/live-feed.scss'
// STAFF
import TriangleSVG from '../../assets/svg/triangle'
import { useSelector } from 'react-redux'
import { WeaponItemProps } from '../../resources/interfaces/weapon'
import { classWithModifiers, getCaseImage, getWeaponImage } from '../../resources/utils'
import TimeAgo from 'timeago-react';
import useTranslation from '../../resources/hooks/useTranslation'
import { MiniUserTemplate } from '../../app/components/other/MiniUser'
// TimeAgo
import Ru from 'timeago.js/lib/lang/ru';
import { register } from 'timeago.js';
import { Person } from '../../resources/interfaces/user'
import { Link } from 'react-router-dom'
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
  item: WeaponItemProps
  user: Person

  user_id: number
  case_id?: number
  contract_id?: number
  upgrade_id?: number

  id: number
  created_at: string
}

function LiveFeedElement(props: LiveFeedElementProps) {
  const user = useSelector(state => state.user)
  const translation = useTranslation()

  const caseImage = getCaseImage(props.case_id || 0)
  const contractImage = getCaseImage(props.contract_id || 0)
  const upgradeImage = getCaseImage(props.upgrade_id || 0)

  const dropImage = caseImage || contractImage || upgradeImage
  return (
    <div className={classWithModifiers("live-feed-element", [props.item.class_name?.toLowerCase()])}>
      <div className="live-feed-element__inner">
        <div className="live-feed-element__info">
          <p className="live-feed-element__title live-feed-hover__hide">
            {props.item.name} - <br />
            {props.item.subname}
          </p>
          <div className="live-feed-element__user live-feed-hover__show">
            <MiniUserTemplate user={props.user || {}} />
          </div>
          <time className="live-feed-element__timeago" dateTime={props.created_at}>
            <TimeAgo
              datetime={(new Date(props.created_at)).getTime() - 1000}
              locale={translation.langCode}
            />
          </time>
          <Link className="ghost" to={"/profile/" + (props.user_id === user.id ? "" : props.user_id)} />
        </div>
        <div className="live-feed-element__imager">
          <div className="live-feed-element__image live-feed-hover__hide">
            <div className="live-feed-element__glow" />
            <div className="live-feed-element__triangle">
              <TriangleSVG />
            </div>
            <img src={getWeaponImage(props.item.id)} alt="weapon" className="live-feed-element__weapon-image" />
          </div>
          <img src={dropImage} alt="drop" className="live-feed-element__case-image live-feed-hover__show" />
          <Link className="ghost" to={"/case/" + (props.case_id || props.contract_id || props.upgrade_id)} />
        </div>
      </div>
    </div>
  )
}

export default LiveFeed
