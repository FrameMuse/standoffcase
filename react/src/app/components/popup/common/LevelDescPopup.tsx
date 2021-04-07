/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/popups/level-desc.scss"
// IMAGES
import { ReactComponent as ShieldSVG } from "assets/svg/shield.svg"
import { ReactComponent as ChevronsUpSVG } from "assets/svg/chevrons-up.svg"
import { ReactComponent as FillTextSVG } from "assets/svg/fill-text.svg";
import OpenCaseBluePNG from "assets/images/icons/open-case-blue.png";
// STAFF
import Button from "../../UI/Button";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import usePopupContext from "../../../../resources/hooks/usePopupContext";
import { useSelector } from "react-redux";
import LevelImage from "app/components/UI/LevelImage";

export default function LevelDescPopup() {
  const { Resolve } = usePopupContext()
  const user = useSelector(state => state.user)
  return (
    <div className="level-desc">
      <div className="level-desc__level">
        <LevelImage level={user.lvl} />
      </div>
      <PopupDefaultLayout className="level-desc__content" width="50em" rowGap="3.5em">
        <PopupArticle type="center" title="Уровень">
          <em>
            Получай опыт - поднимай уровень. За каждый новый <br />
            уровень тебя ждёт подарок!
          </em>
        </PopupArticle>
        <div className="level-desc__ways">
          <LevelDescWay icon={<img src={OpenCaseBluePNG} className="icon" />} title="Открытие кейса" xp="300" />
          <LevelDescWay icon={<FillTextSVG />} title="Создание контракта" xp="300" />
          <LevelDescWay icon={<ChevronsUpSVG />} title="Апгрейд скина" xp="300" />
          <LevelDescWay icon={<ShieldSVG />} title="Участие в сражение" xp="300" />
        </div>
      </PopupDefaultLayout>
    </div>
  )
}

function LevelDescWay(props: { icon: any; title: string; xp: string | number }) {
  return (
    <div className="level-desc-way">
      <div className="level-desc-way__circle">{props.icon}</div>
      <div className="level-desc-way__title">{props.title}</div>
      <div className="level-desc-way__xp">+{props.xp}XP</div>
    </div>
  )
}
