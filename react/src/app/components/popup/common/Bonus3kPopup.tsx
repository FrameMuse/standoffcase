/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/popups/bonus-3k.scss"
// IMAGES
import { ReactComponent as SVGStar } from "assets/svg/star.svg"
// STAFF
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider"
import useTranslation from "resources/hooks/useTranslation"
import Timer from "app/components/UI/Timer"
import Input from "app/components/UI/Input"
import Button from "app/components/UI/Button"
import { inter } from "resources/utils"
import AuthPopup from "./AuthPopup"
import { useSelector } from "react-redux"

export default function Bonus3kPopup() {
  const { article, contestArticle, other } = useTranslation(trans => trans.popup.bonus3k)
  const user = useSelector(state => state.user)
  if (!user.authed) {
    return <AuthPopup />
  }
  return (
    <PopupDefaultLayout className="bonus-3k" width="70em">
      <div className="bonus-3k__header">
        <PopupArticle title={article?.title}>
          {article?.desc}
        </PopupArticle>
        <Timer date={new Date()} />
      </div>
      <div className="bonus-3k__contest bonus-3k__contest--submited">
        <PopupArticle heading="h3" title={contestArticle?.title}>
          {inter(contestArticle?.desc)}
        </PopupArticle>
        <Input placeholder={other?.yourStandoffId} width="100%" />
        <Button color="yellow">{other?.submit}</Button>
        <div className="bonus-3k-overlap">
          <div className="bonus-3k-overlap__circle">
            <SVGStar />
          </div>
          <h3>{other?.submited}</h3>
        </div>
      </div>
      <div className="bonus-3k__participants">
        <PlayerList title={other?.lastWinners} list={[]} count={90} />
        <PlayerList title={other?.lastWinners} list={[]} count={90} />
      </div>
    </PopupDefaultLayout>
  )
}

function PlayerList(props: { title?: string; list: string[]; count: number }) {
  return (
    <div className="player-list">
      <h3>{props.title}</h3>
      <div className="player-list__container">
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list__player" />
        <div className="player-list-counter">
          <span className="player-list-counter__number">+{props.count}</span>
        </div>
      </div>
      {/* <img src="" alt="" className="player-list__avatar"/> */}
    </div>
  )
}
