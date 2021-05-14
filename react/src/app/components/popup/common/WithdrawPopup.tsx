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
import { fetchWithdrawCreate, fetchWithdrawItems } from "../../../api/actions";
import { WeaponDropProps, WeaponItemProps } from "../../../../resources/interfaces/weapon";
import { BulletPointsContainer } from "../../UI/BulletPointsContainer";
import usePopupContext from "../../../../resources/hooks/usePopupContext";
import SelectorList from "../../UI/SelectorList";
import Standoff from "../../../controllers/Standoff";
import MutuableQuery from "app/components/other/MutuableQuery";
import { PopupDefaultLayout } from "../PopupProvider";
import { ClientAPI } from "app/api/client";
import useAddNotify from "resources/hooks/useAddNotify";
import { useSelector } from "react-redux";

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
  const user = useSelector(state => state.user)
  const addNotify = useAddNotify()
  const { Resolve } = usePopupContext()
  const [randomPrice] = useState(getMockRandom(props.weaponDrop.id))
  const [skin, setSkin] = useState<Skin>()

  function submit() {
    if (!props.weaponDrop || !skin) return

    ClientAPI
      .query(fetchWithdrawCreate(props.weaponDrop.id, skin.item.id, randomPrice))
      .then(({ error }) => {
        if (error) return
        props.onWithdraw()
        Resolve()
        addNotify("awaitWithdrawAdmission")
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
                В профиле на сайте и в игре Standoff 2.
                <br />
                <div className="withdraw-avatar">
                  <span>Ваша аватарка на сайте</span>
                  <img src={user.getStandoffPhoto()} className="withdraw-avatar__image" />
                </div>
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
              <MutuableQuery action={fetchWithdrawItems}>
                {({ payload: skins }) => (
                  <div className="withdraw-selector__selector">
                    {/* <Skeleton width="25em" height="2em" /> */}
                    <SelectorList options={skins.map(skin => new Skin(skin))} onSelect={setSkin} />
                  </div>
                )}
              </MutuableQuery>
            </div>
          </div>
          <div className="withdraw__section">
            <Button className="withdraw__button" onClick={submit}>Я выставил предмет и жду вывод</Button>
          </div>
        </div>
      </div>
      <div className="withdraw-sidebar">
        <img src={Snayper} alt="Snayperman" className="withdraw-sidebar__snayper" />
      </div>
    </div>
  )
}
