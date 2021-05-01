/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../assets/scss/views/live-feed.scss'
// IMAGES
import BattlePNG from "assets/images/stats/battle.png"
import CasesPNG from "assets/images/stats/cases.png"
import ContractPNG from "assets/images/stats/contract.png"
import UpgradePNG from "assets/images/stats/upgrade.png"
// STAFF
import TriangleSVG from '../../assets/svg/triangle'
import { useSelector } from 'react-redux'
import { WeaponItemProps } from '../../resources/interfaces/weapon'
import { classWithModifiers, getCaseImage, getWeaponImage } from '../../resources/utils'
import TimeAgo from 'timeago-react';
import useTranslation from '../../resources/hooks/useTranslation'
import { MiniUserTemplate } from '../../app/components/other/MiniUser'
import { Person } from '../../resources/interfaces/user'
import { Link } from 'react-router-dom'
// TimeAgo
import Ru from 'timeago.js/lib/lang/ru';
import { register } from 'timeago.js';
import { useState } from 'react'
register("ru", Ru)

function LiveFeed() {
  const liveFeed = useSelector(state => state.liveFeed)
  const [filter, setFilter] = useState(true)
  /**
   * + Works only when 'filter' is true
   * + Drops all items, except with rarity: Legendary, Arcane
   */
  function filterPredicate(element: LiveFeedElementProps) {
    if (!filter) {
      return true
    }

    return ["Legendary", "Arcane"].includes(element.item.class_name)
  }
  return (
    <div className="live-feed">
      <div className="live-feed__header">
        <div className="live-feed__left">
          <span className="live-feed__status" />
          <h2 className="live-feed__title">Live-лента</h2>
        </div>
        <div className="live-feed-filter" onClick={() => setFilter(!filter)}>
          <span className="live-feed-filter__key">Top</span>
          <span className="live-feed-filter__value">{filter ? "filtered" : "all"}</span>
        </div>
      </div>
      <div className="live-feed__container">
        {liveFeed.filter(filterPredicate).map((element, index) => (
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
  bonus_id?: number
  contract_id?: number
  upgrade_id?: number

  id: number
  fast: number // Boolean
  created_at: string
}

function LiveFeedElement(props: LiveFeedElementProps) {
  const user = useSelector(state => state.user)
  const translation = useTranslation()
  function DebugImage() {
    const Pprops = props
    debugger
  }
  return (
    <div className={classWithModifiers("live-feed-element", [props.item.class_name?.toLowerCase()])}>
      <div className="live-feed-element__inner">
        <div className="live-feed-element__info">
          <p className="live-feed-element__title live-feed-hover__hide">
            {props.item.name}
            <br />
            {props.item.subname}
          </p>
          <div className="live-feed-element__user live-feed-hover__show">
            <MiniUserTemplate user={props.user} />
          </div>
          <time className="live-feed-element__timeago" dateTime={props.created_at}>
            <TimeAgo
              datetime={(new Date(props.created_at)).getTime() + (10 * 1000)}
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
          {props.case_id && (
            <ImageAndLink image={getCaseImage(props.case_id)} link={"/case/" + props.case_id} />
          )}
          {props.contract_id && (
            <ImageAndLink image={ContractPNG} link="/contract" />
          )}
          {props.upgrade_id && (
            <ImageAndLink image={UpgradePNG} link="/upgrade" />
          )}
          {/* {props.bonus_id && (
            <ImageAndLink image={bonusp} link="/wheel" />
          )} */}
        </div>
      </div>
      {process.env.NODE_ENV === "development" && (
        <a className="ghost" onClick={DebugImage} />
      )}
    </div>
  )
}

function ImageAndLink(props: { image: string; link: string }) {
  return (
    <>
      <img src={props.image} alt="drop" className="live-feed-element__case-image live-feed-hover__show" />
      <Link className="ghost" to={props.link} />
    </>
  )
}

export default LiveFeed
