/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/payment.scss"
// IMAGES
import Item500 from "../../assets/images/item_500.png"
// STAFF
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import { useEffect, useState } from "react"
import { classWithModifiers } from "../../resources/utils"
import Input from "../../app/components/UI/Input"
import Button from "../../app/components/UI/Button"
import If from "../../app/components/UI/If"
import useTranslation from "../../resources/hooks/useTranslation"

const payments = [
  <PaySystem title="Первый способ" image="cards" send={{ type: "UNITPAY", method: "card" }} />,
  <PaySystem title="Второй способ" image="cards" send={{ type: "GAMEMONEY", method: "card" }} />,
  <PaySystem title="QIWI" image="qiwi" send={{ type: "QIWI", method: "qiwi" }} />,
  <PaySystem image="yandex_money" send={{ type: "UNITPAY", method: "yandex" }} />,
  <PaySystem image="yandex_money" send={{ type: "UNITPAY", method: "yandex" }} />,
  <PaySystem image="yandex_money" send={{ type: "UNITPAY", method: "yandex" }} />,

  // <PaySystem image="apple_pay" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="sberbank" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem title="WMZ" image="webmoney" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem title="WMR" image="webmoney" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem title="Скины" image="skinsback" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem title="Скины" image="skinpay" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem title="Моб. платежы" image="mobiles" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="samsung_pay" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="ethereum" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="bitcoin" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="psb" send={{ type: "UNITPAY", method: "anal" }} />,
  // <PaySystem image="alfa_bank" send={{ type: "UNITPAY", method: "anal" }} /> ,
]

const bonues = [
  {
    image: Item500,
    title: "Скидка на открытие кейса 50%"
  },
  {
    image: Item500,
    title: "Промокод к пополнению баланса"
  },
  {
    image: Item500,
    title: "Кейс до 500Р"
  },

  {
    image: Item500,
    title: "Бонусный баланс"
  },
  {
    image: Item500,
    title: "5 скинов для контракта"
  },
  {
    image: Item500,
    title: "+20% к пополнению"
  },
]

interface BonusItem {
  id: number
  title: string
  image: string
}

export function Payment() {
  const { currency } = useTranslation()

  const [page, setPage] = useState<"method" | "bonus" | "promo">("method")
  const [sum, setSum] = useState(100)
  const [method, setMethod] = useState<ReturnType<typeof PaySystem>>()

  const [bonus, setBonus] = useState<BonusItem | null>(null)
  const [promo, setPromo] = useState<string | null>(null)

  useEffect(() => setBonus(bonus => promo ? null : bonus), [promo])
  useEffect(() => setPromo(promo => bonus ? null : promo), [bonus])

  const isPageActive = (pageD: string) => pageD === page ? "active" : null
  const Bottom = ({ children }: { children: any }) => (
    <div className="payment-bottom">
      {method && (Boolean(bonus) || promo) ? <Button className="payment-bottom__button">Пополнить баланс</Button> : children}
    </div>
  )

  return (
    <Branch className="payment">
      <BranchSidebar>
        <div className="payment-nav">
          <div className={classWithModifiers("payment-nav__link", [isPageActive("method")])} onClick={() => setPage("method")}>Выбор способа оплаты</div>
          <div className={classWithModifiers("payment-nav__link", [isPageActive("bonus")])} onClick={() => setPage("bonus")}>Выбор бонуса</div>
          <div className={classWithModifiers("payment-nav__link", [isPageActive("promo")])} onClick={() => setPage("promo")}>Активация промокода</div>
        </div>
      </BranchSidebar>
      <BranchSection flex="unset">
        <BranchHeader title="Выбор способа" desc="Для пополнения баланса вы будете перемещены на сайт платёжной системы." />
        <BranchContainer>
          <If state={page === "method"}>
            <div className="pay-systems">
              {payments.map((payment, index) => (
                <div
                  key={"system_" + index}
                  children={payment}
                  onClick={() => setMethod(payment)}
                  className={classWithModifiers("pay-systems__system", [method === payment ? "selected" : null])} />
              ))}
            </div>
            <p className="payment__text">
              Баланс пополняется моментально, но если этого не произошло в течение часа напишите <br />
              нам на почту support@standoffcase.net, указав подробные данные платежа.
            </p>
            <div className="payment-sum">
              <h2 className="payment-sum__title">Сумма</h2>
              <Input type="number" color="white" icon={currency.symbol} iconColor="broom" width="5em" value={sum} onChange={event => setSum(+event.target.value)} />
            </div>
            <Bottom>
              {!method && <Button disabled className="payment-bottom__button">Выберите способ оплаты</Button>}
              {method && <Button className="payment-bottom__button" onClick={() => setPage("bonus")}>Продолжить</Button>}
            </Bottom>
          </If>
          <If state={page === "bonus"}>
            <div className="payment-bonuses">
              {bonues.map((bonusItem, index) => (
                <div className={classWithModifiers("payment-bonuses__bonus", [bonus === bonusItem ? "active" : null])} onClick={() => setBonus(bonusItem as any)} key={"bonus2_" + index}>
                  <img src={bonusItem.image} alt="bonus image" className="payment-bonuses__image"/>
                  <div className="payment-bonuses__title">{bonusItem.title}</div>
                </div>
              ))}
            </div>
            <Bottom>
              {!bonus && <Button disabled className="payment-bottom__button">Выберите бонус</Button>}
              {Boolean(bonus) && <Button className="payment-bottom__button" onClick={() => setPage("promo")}>Продолжить</Button>}
            </Bottom>
          </If>
          <If state={page === "promo"}>
            <Promo onChange={setPromo} />
            <Bottom>
              {!promo && <Button disabled className="payment-bottom__button">Введите промокод</Button>}
            </Bottom>
          </If>
        </BranchContainer>
      </BranchSection>
    </Branch>
  )
}

function Promo({ onChange }: { onChange: (value: string) => void }) {
  const [percent, setPercent] = useState(30)
  return (
    <div className="payment-promo">
      <Input color="white" width="20em" onChange={event => onChange(event.target.value)} defaultValue="IOBGRNUW543" />
      <div className="payment-promo-bar">
        <div className="payment-promo-bar__progress" style={{ width: percent + "%" }} />
        <div className="payment-promo-bar__inner">
          <span>Бонус от промокода</span>
          <em>+{percent}%</em>
        </div>
      </div>
    </div>
  )
}

interface PaySystemData {
  type: "UNITPAY" | "GAMEMONEY" | "QIWI"
  method: string
}
interface PaySystemProps {
  title?: string
  image: string
  send: PaySystemData
}
export function PaySystem({ title, image }: PaySystemProps) {
  const Image = require("../../assets/images/pay_systems/" + image + ".png")
  return (
    <>
      {title && <span className="pay-systems__note">{title}</span>}
      <img src={Image.default} alt={title || image} className="pay-systems__image" />
    </>
  )
}
