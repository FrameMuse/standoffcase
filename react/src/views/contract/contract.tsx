/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/views/contract.scss"
// IMAGES
import { ReactComponent as SVGArrow } from "assets/svg/arrow.svg"
// STAFF
import Branch, { BranchContainer, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import RaritySelector from "../../app/components/Standoff/RaritySelector"
import Button from "../../app/components/UI/Button"
import Weapon from "../../app/components/Standoff/Weapon"
import { fetchMaxContractDrop, getUserInventory, postCreateContract } from "../../app/api/actions"
import { WeaponDropProps, WeaponRarity } from "../../resources/interfaces/weapon"
import { useState } from "react"
import { ClientAPI } from "../../app/api/client"
import If from "../../app/components/UI/If"
import useTranslation from "../../resources/hooks/useTranslation"
import { InventoryContainer } from "../../app/components/Standoff/LocalInventory"
import Skeleton from "../../app/skeletons/skeleton"
import { useDispatch, useSelector } from "react-redux"
import { classWithModifiers, getWeaponImage, inter } from "../../resources/utils"
import { CreateContractRequest } from "../../app/api/requests"
import Standoff from "../../app/controllers/Standoff"
import useCacheQuery from "resources/hooks/useCacheQuery"
import Loader from "app/components/other/Loader"
import Error from "app/components/other/Error"
import Game from "app/components/Standoff/Game"
import { Article } from "app/components/formatting/article"
import LevelImage from "app/components/UI/LevelImage"
import WeaponImage from "app/components/Standoff/WeaponImage"
import CanvasDrawing from "./CanvasDrawing"

function useSlots() {
  const dispatch = useDispatch()
  const slots = useSelector(state => state.contracts)

  function add(drop: WeaponDropProps) {
    dispatch({
      type: "CONTRACT/ADD",
      payload: [drop]
    })
  }

  function remove(drop: WeaponDropProps) {
    dispatch({
      type: "CONTRACT/REMOVE",
      payload: [drop]
    })
  }

  function clear() {
    dispatch({ type: "CONTRACT/CLEAR" })
  }

  return { slots, add, remove, clear }
}

export default function Contract() {
  const contract = useTranslation(trans => trans.views.contract)
  const user = useSelector(state => state.user)
  const [status, setStatus] = useState<"waiting" | "checking" | "signing" | "finished">("waiting")
  const [drop, setDrop] = useState<CreateContractRequest | null>(null)
  const { slots, add, remove, clear } = useSlots()
  const [rarity, setRarity] = useState<WeaponRarity>()

  const { loading, error, payload, reload } = useCacheQuery(getUserInventory(user.id, "active", { rarity }))

  const mockSlots: (WeaponDropProps | null)[] = [...slots, ...Array(8 - slots.length)]
  const totalPrice = slots.reduce((result, slot) => result + slot.item.price, 0)

  const MIN_DROP_PRICE = (totalPrice / 4).toPrice()
  const MAX_DROP_PRICE = (totalPrice * 4).toPrice()
  const IS_DISABLED = slots.length < 3

  function createContract() {
    if (!payload) return

    const ids = slots.map(slot => slot.id)
    ClientAPI
      .query(postCreateContract(ids))
      .then(({ error, payload: dropPayload }) => {
        if (error || !dropPayload) return

        reload()
        setDrop(dropPayload)
        setStatus("finished")
        clear()
      })
  }

  function sellDrop() {
    if (!drop) return

    Standoff
      .sell(drop.id)
      .then(() => {
        reload()
        setDrop(null)
        setStatus("waiting")
      })
  }

  if (error) {
    return (
      <Error code={payload?.error || -670001} onClick={() => reload()} />
    )
  }

  return (
    <Branch className="contract">
      <BranchSidebar style={{ width: "40em" }}>
        <div className="branch__header">
          <Article className="branch-article" title={contract.sidebarTitle}>
            {(loading || !payload) ? (
              <>
                <Skeleton width="10em" />
                <Skeleton width="7.5em" />
              </>
            ) : (
              inter(contract.sidebardesc, { itemsCount: payload.items.total - slots.length })
            )}
          </Article>
          <RaritySelector onSelect={setRarity} />
        </div>
        <BranchContainer>
          {(loading || !payload) ? (
            <Loader />
          ) : (
            <InventoryContainer maxHeight="59em" action={[contract.buttons?.add || "", add]} exept={slots.map(slot => slot.id)} drops={payload.items.data} />
          )}
        </BranchContainer>
      </BranchSidebar>
      <BranchSection>
        <div className="branch__header">
          <Article className="branch-article" title={contract.article?.title}>
            {inter(contract.article?.desc)}
          </Article>
          <Button onClick={clear}>
            <em>{contract.clearSlots}</em>
          </Button>
        </div>
        <If state={status === "waiting" || status === "checking"}>
          <BranchContainer>
            <div className="contract-slots">
              {mockSlots.map((slot: WeaponDropProps | null, index) => (
                <div className="contract-slots__slot" key={"slot_" + index}>
                  <If state={!slot}>
                    <div className="contract-slots__number" key={"contract_slot_" + index}>{index + 1}</div>
                  </If>
                  {slot && <Weapon {...slot} action={[contract.buttons?.remove || "", () => remove(slot)]} />}
                </div>
              ))}
            </div>
          </BranchContainer>
        </If>
        {status === "signing" && (
          <BranchContainer>
            <div className="contract-sign">
              <div className="contract-sign-header">
                <div className="contract-sign-header__heading">Контракт</div>
                <p className="contract-sign-header__date">
                  Дата
                  <br />
                  {(new Date).toLocaleDateString()}
                </p>
              </div>
              <div className="contract-sign__container">
                <div className="contract-sign__left">
                  <div className="contract-sign__info">
                    <div className="contract-sign__row">
                      <div className="contract-sign__title">Пользователь</div>
                      <div className="contract-user">
                        <img src={user.photo} alt="avatar" className="contract-user__image" />
                        <span className="contract-sign__text">{user.firstname}</span>
                      </div>
                    </div>
                    <div className="contract-sign__row">
                      <div className="contract-sign__title">Уровень</div>
                      <div className="contract-level">
                        <div className="contract-level__level">
                          <LevelImage level={user.lvl} />
                        </div>
                        <span className="contract-sign__text">Уровень {user.lvl}</span>
                      </div>
                    </div>
                  </div>
                  <div className="contract-sign__content">
                    <div className="contract-sign__title">Внесенные предметы</div>
                    <div className="contract-sign-items">
                      {mockSlots.map((slot, index) => (
                        <div className="contract-sign-items__item" key={"item_" + index}>
                          <span className="contract-sign-items__index">{index + 1}.</span>
                          {slot ? (
                            <span>{slot.item.name} {slot.item.subname}</span>
                          ) : (
                            <span>Empty</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="contract-sign__content">
                    <div className="contract-sign__title">Ваша подпись</div>
                    <br />
                    <br />
                    <br />
                    <br />
                  </div>
                </div>
                <div className="contract-sign__right">
                  <div className="contract-sign__row contract-sign__row--0">
                    <div className="contract-sign__title">Форма #</div>
                    <div className="contract-sign__text">9355-4442-7480</div>
                  </div>
                  <div className="contract-sign__content">
                    <div className="contract-sign-weapon">
                      <div className="contract-sign__title">Полученный предмет</div>
                      <div className="contract-sign-weapon__image">
                        <WeaponImage disabled />
                      </div>
                      <div className="contract-sign-weapon__status">Ожидание предмета...</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contract-sign__bottom">
                <p>
                  Вам необходимо ознакомиться с контактом, а затем подпиать его. После подписания контракта,
                  нажмите кнопку “Отправить”.
                </p>
              </div>
              <CanvasDrawing color="#526b80" className="contract-sign__field" />
            </div>
          </BranchContainer>
        )}
        {(status === "checking" && !IS_DISABLED) && (
          <MaxPossibleDrop drops={slots.map(slot => slot.id)} />
        )}
        {status !== "finished" && (
          <BranchContainer>
            <div className="contract-create">
              <div className="contract-create__info">
                <div className="contract-column">
                  <span className="contract-column__title">{contract.create?.column1?.title}</span>
                  <span className="contract-column__desc">{inter(contract.create?.column1?.desc, { itemsCount: slots.length, price: totalPrice.toPrice() })}</span>
                </div>
                <div className={classWithModifiers("contract-create-circle", [!IS_DISABLED && "active"])}>
                  <SVGArrow className="contract-create-circle__arrow" />
                </div>
                <div className="contract-column">
                  <span className="contract-column__title">{contract.create?.column2?.title}</span>
                  <span className="contract-column__desc">{inter(contract.create?.column2?.desc, { minPrice: MIN_DROP_PRICE, maxPrice: MAX_DROP_PRICE })}</span>
                </div>
              </div>
              <Button onClick={() => setStatus("checking")} style={{ justifyContent: "center", width: "30ch" }} disabled={IS_DISABLED} color={IS_DISABLED ? "red" : "yellow"}>{IS_DISABLED ? (contract.create?.button?.error + " - " + (3 - slots.length)) : contract.create?.button?.default}</Button>
            </div>
          </BranchContainer>
        )}
        {status === "finished" && payload && (
          <Game.Final drops={payload.items.data} onSellDrop={sellDrop} onExit={() => setStatus("waiting")} />
        )}
      </BranchSection>
    </Branch>
  )
}

function MaxPossibleDrop(props: { drops: number[] }) {
  const { loading, error, payload: weapon } = useCacheQuery(fetchMaxContractDrop(props.drops))

  if (error || weapon?.error) {
    return <Error code={weapon?.error} />
  }

  return (
    <div className={classWithModifiers("contract-max-drop", [weapon?.class_name?.toLowerCase()])}>
      <div className="contract-max-drop__title">Максимальный приз</div>
      {weapon && (
        <div className="contract-max-drop__weapon">
          <div className="contract-max-drop__rarity"></div>
          <img src={getWeaponImage(weapon.id)} alt="weapon" className="contract-max-drop__image" />
        </div>
      )}
      <div className="contract-max-drop__info">
        <div className="contract-max-drop__name">
          {(!loading && weapon) ? `${weapon.name} - ${weapon.subname}` : <Skeleton />}
        </div>
        <div className="weapon-price contract-max-drop__price">
          {(!loading && weapon) ? weapon.price.toPrice() : <Skeleton />}
        </div>
      </div>
    </div>
  )
}
