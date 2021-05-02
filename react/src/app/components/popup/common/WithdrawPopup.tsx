/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// IMAGES
import Snayper from "../../../../assets/images/snayper.png"
// STAFF
import { useState } from "react";
import { Article } from "../../formatting/article";
import Button from "../../UI/Button";
import useCacheQuery from "../../../../resources/hooks/useCacheQuery";
import { fetchWithdrawItems } from "../../../api/actions";
import { WeaponDropProps, WeaponItemProps } from "../../../../resources/interfaces/weapon";
import Error from "../../other/Error";
import Skeleton from "../../../skeletons/skeleton";
import { BulletPointsContainer } from "../../UI/BulletPointsContainer";
import usePopupContext from "../../../../resources/hooks/usePopupContext";
import SelectorList from "../../UI/SelectorList";
import Standoff from "../../../controllers/Standoff";
import QueryWithCover from "app/components/other/QueryWithCover";
import { PopupDefaultLayout } from "../PopupProvider";

export class Skin {
  item: WeaponItemProps
  constructor(weapon: WeaponItemProps) {
    this.item = weapon
  }
  toString() {
    return [this.item.name, " ", this.item.subname]
  }
}


const getRandomFloat = () => Math.random()
const getMockRandom = (number: number) => Number(String(number ** 1.123).slice(-2)) / 100

export default function WithdrawPopup(props: { weaponDrop: WeaponDropProps, onWithdraw: () => void }) {
  const { Resolve } = usePopupContext()
  const [randomPrice] = useState(getMockRandom(props.weaponDrop.id))
  const [skin, setSkin] = useState<Skin>()

  function submit() {
    Standoff
      .sell(props.weaponDrop.id)
      .then(() => {
        props.onWithdraw()
        Resolve()
      })
  }

  if (props.weaponDrop.item.price < 25) {
    return (
      <PopupDefaultLayout title="Ошибка" desc={<em>Вывод доступен от 25 голды</em>}>
        <br />
        <br />
        <Button color="green" onClick={Resolve}>Понял</Button>
      </PopupDefaultLayout>
    )
  }

  return (
    <div className="withdraw">
      <div className="withdraw__inner">
        <div className="withdraw__content">
          <Article className="withdraw-article" title="Вывод предмета">
            <em>Для вывода предмета в виде голды необходимо:</em>
          </Article>
          <div className="withdraw__section">
            <BulletPointsContainer>
              <p title="Установить одинаковые аватарки">
                В профиле на сайте и  в игре Standoff 2.
              </p>
              <p title="Выбрать любой скин">
                Из списка ниже и выставить его на продажу
                на рынок по цене <span className="yellow-color">{(props.weaponDrop.item.price + randomPrice).toFixed(2)}</span> <span className="white-color">голды</span>. Если у вас
                нет ни одного из представленных
                предметов, рекомендуем приобрести
                его на рынке Standoff 2.
              </p>
            </BulletPointsContainer>
          </div>
          <div className="withdraw__section">
            <div className="withdraw-selector">
              <div className="withdraw-selector__title">Выбрать любой скин</div>
              <QueryWithCover action={fetchWithdrawItems}>
                {({ payload: skins }) => (
                  <div className="withdraw-selector__selector">
                    {/* <Skeleton width="25em" height="2em" /> */}
                    <SelectorList options={skins.map(skin => new Skin(skin))} onSelect={setSkin} />
                  </div>
                )}
              </QueryWithCover>
            </div>
          </div>
          <div className="withdraw__section">
            <Button className="withdraw__button" onClick={submit}>Я конечно всё понял</Button>
          </div>
        </div>
      </div>
      <div className="withdraw-sidebar">
        <img src={Snayper} alt="Snayperman" className="withdraw-sidebar__snayper" />
      </div>
    </div>
  )
}
