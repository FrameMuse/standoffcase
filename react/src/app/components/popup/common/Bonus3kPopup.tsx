/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/popups/bonus-3k.scss"
// STAFF
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider"
import useTranslation from "resources/hooks/useTranslation"
import Timer from "app/components/UI/Timer"
import Input from "app/components/UI/Input"
import Button from "app/components/UI/Button"
import { inter } from "resources/utils"

export default function Bonus3kPopup() {
  const { article, contestArticle } = useTranslation(trans => trans.popup.bonus3k)
  return (
    <PopupDefaultLayout className="bonus-3k" width="70em">
      <div className="bonus-3k__header">
        <PopupArticle title={article?.title}>
          {article?.desc}
        </PopupArticle>
        <Timer entries={["01", "03", "54"]} />
      </div>
      <div className="bonus-3k__contest">
        <PopupArticle heading="h3" title={contestArticle?.title}>
          {inter(contestArticle?.desc)}
        </PopupArticle>
        <Input placeholder="Ваш Standoff 2 ID" width="100%" />
        <Button color="yellow">Участвовать</Button>
      </div>
      <div className="bonus-3k__participants">
        <PlayerList title="Последние победители" list={[]} count={90} />
        <PlayerList title="В розыгрыше участвуют" list={[]} count={90} />
      </div>
    </PopupDefaultLayout>
  )
}

function PlayerList(props: { title: string; list: string[]; count: number }) {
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
