/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/popups/withdraw.scss"
// IMAGES
import Snayper from "../../../assets/images/snayper.png"
// STAFF
import { Fragment, ReactElement, useEffect, useState } from "react";
import { Article } from "../formatting/article";
import Button from "../UI/Button";
import Selector from "../UI/Selector";
import useCacheQuery from "../../../resources/hooks/useCacheQuery";
import { fetchWithdrawCreate, fetchWithdrawItems } from "../../api/actions";
import { WeaponProps } from "../../../resources/interfaces/weapon";
import Error from "../other/Error";
import Skeleton from "../../skeletons/skeleton";
import { ComplicatedString } from "../../../resources/interfaces/Class";
import { LocalPopup } from "../../controllers/Popup";

export class Skin {
  weapon: WeaponProps
  constructor(weapon: WeaponProps) {
    this.weapon = weapon
  }
  toString() {
    return [this.weapon.name, " ", this.weapon.subname, <span className="green-color"> {" > "} {this.weapon.price.toPrice()}</span>]
  }
}


const getRandomFloat = () => Math.floor(Math.random() * 100) / 100
function RandomPrice({ price }: { price: number }) {
  const [value, setValue] = useState(getRandomFloat())
  useEffect(() => {
    const interval = setInterval(() => setValue(getRandomFloat()), 10)

    return () => {
      clearInterval(interval)
    }
  }, [])
  return <span className="green-color">{price + value}</span>
}


export default function WithdrawPopup(props: { weapon: WeaponProps, onSubmit: (skin: Skin, randomPrice: number) => void } & LocalPopup) {
  const [skin, setSkin] = useState<Skin>()
  const { loading, error, payload: skins } = useCacheQuery(fetchWithdrawItems)
  const randomPrice = Math.floor(Math.random() * 100) / 100
  // const { payload: } = useCacheQuery(fetchWithdrawCreate(props.id, props.item_id))
  if (error) {
    return <Error text="An error occured" />
  }
  return (
    <div className="withdraw">
      <div className="withdraw__inner">
        <div className="withdraw__content">
          <Article prefix="withdraw-article" title="Вывод предмета">
            <em>Для вывода предмета в виде голды необходимо:</em>
          </Article>
          <div className="withdraw__section">
            <BulletPointsContainer>
              <p title="Установить одинаковые аватарки">
                В профиле на сайте и  в игре Standoff 2.
              </p>
              <p title="Выбрать любой скин">
                Из списка ниже и выставить его на продажу
                на рынок по цене <RandomPrice price={props.weapon.price} /> <span className="white-color">голды</span>. Если у вас 
                нет ни одного из представленных
                предметов, рекомендуем приобрести
                его на рынке Standoff 2.
              </p>
            </BulletPointsContainer>
          </div>
          <div className="withdraw__section">
            <div className="withdraw-selector">
              <div className="withdraw-selector__title">Выбрать любой скин</div>
              <div className="withdraw-selector__selector">
                {loading && <Skeleton width="25em" height="2em" />}
                {!loading && skins && (
                  // @ts-ignore
                  <Selector type="list" options={skins.filter(skin => skin.price <= props.weapon.price).sort((skinA, skinB) => skinA.price + skinB.price).map(skin => new Skin(skin))} onSelect={setSkin} />
                )}
              </div>
            </div>
          </div>
          <div className="withdraw__section">
            <Button className="withdraw__button" onClick={() => skin && props.onSubmit(skin, randomPrice)}>Я конечно всё понял</Button>
            <Button className="withdraw__button" onClick={() => props.thisResolve()}>Resolve</Button>
          </div>
        </div>
      </div>
      <div className="withdraw-sidebar">
        <img src={Snayper} alt="Snayperman" className="withdraw-sidebar__snayper"/>
      </div>
    </div>
  )
}

function BulletPointsContainer({ children }: { children: ReactElement<HTMLElement>[] }) {
  return (
    <div className="bullet-points">
      {children.map((child, index) => (
        <div className="bullet-points__point">
          <div className="bullet-points__circle">
            <span className="bullet-points__index">{index}</span>
          </div>
          <div className="bullet-points__container">
            <div className="bullet-points__title">{child.props.title}</div>
            <p className="bullet-points__desc">{child.props.children}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
