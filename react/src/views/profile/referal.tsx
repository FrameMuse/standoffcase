/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCCS
import "../../assets/scss/views/profile/referal.scss"
// IMAGES
import CopyImage from "../../assets/images/icons/copy.png"
// STAFF
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"
import Input from "../../app/components/UI/Input"
import Button from "../../app/components/UI/Button"
import { useDispatch } from "react-redux"
import { ClientAPI } from "../../app/api/client"
import { fetchReferalCodeActive, fetchReferalCodeUpdate, fetchReferalInfo } from "../../app/api/actions"
import useAddNotify from "../../resources/hooks/useAddNotify"
import { stopBubbling } from "../../resources/utils"
import { FormCollection } from "../../resources/interfaces/Object"
import Table, { TableUser } from "../../app/components/formatting/table"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import { debounce } from "../../resources/utils/snippets"

function getRankImage(id: number) {
  return require("../../assets/images/ranks/" + id + ".png").default
}

export default function Referal() {
  const addNotify = useAddNotify()
  function Copy() {
    navigator.permissions.query({ name: "clipboard-write" }).then(result => {
      if (["granted", "prompt"].includes(result.state)) {
        navigator.clipboard.writeText("pizda").then(() => {
          addNotify("Скопировано")
        }, function() {
          addNotify("Некопируется", "error")
        });
      } else {
        addNotify("Нету разрешения на копирование", "error")
      }
    });
  }
  function UpdateCode(code: string) {
    if (code.length < 3) return
    ClientAPI
      .query(fetchReferalCodeUpdate(code))
  }
  function ActivateCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const codeInput = event.currentTarget.elements.namedItem("invite-code") as HTMLInputElement | null
    if (!codeInput?.value || codeInput.value.length < 3) return
    ClientAPI
      .query(fetchReferalCodeActive(codeInput.value))
  }
  return (
    <QueryWithCover action={fetchReferalInfo}>
      {({ payload }) => {
        const curRefLvl = payload.lvls[payload.user.level] // Current referal level
        const nextRefLvl = payload.lvls[payload.user.level] // Next referal level from current
        return (
          <BranchSection>
            <BranchHeader title="Реферальная система" desc="Зарабатывай баланс" />
            <BranchContainer>
              <div className="referal-main">
                <div className="referal-flag">
                  <div className="referal-flag__title">Ваш уровень</div>
                  <img src={"https://standoffcase.ru/assets/img/rank/" + payload.user.level + ".png"} alt="rang flag image" className="referal-flag__image"/>
                  <div className="referal-flag__completion">
                    <div className="referal-flag__title">{payload.user.exp} из {nextRefLvl.exp}</div>
                    <div className="referal-flag__text">до уровня {payload.user.level + 1}</div>
                  </div>
                </div>
                <div className="referal-main__container">
                  <div className="referal-stats">
                    <div className="referal-stats__entry">
                      <div className="referal-stats__value">{curRefLvl.percent}%</div>
                      <div className="referal-stats__key">Текущий процент от пополения</div>
                    </div>
                    <div className="referal-stats__entry">
                      <div className="referal-stats__value">{payload.count}</div>
                      <div className="referal-stats__key">Текущих рефералов</div>
                    </div>
                    <div className="referal-stats__entry">
                      <div className="referal-stats__value">{payload.user.balance.toPrice()}</div>
                      <div className="referal-stats__key">Текущий заработок от рефералов</div>
                    </div>
                  </div>
                  <div className="referal-invite">
                    <div className="referal-invite__section">
                      <div className="referal-invite__title">Ваш инвайт-код</div>
                      <Input width="100%" defaultValue={payload.user.code} onChange={debounce(event => UpdateCode(event.target.value), 250)} />
                      <p className="referal-invite__desc">
                        Делитесь своим кодом с друзьями и получайте бонусы за каждое их пополнение. Вы можете
                        изменить свой инвайт-код на более удобный и запоминающийся. Для этого просто нажмите
                        на соответствующую кнопку. Код может состоять только из латинских букв и цифр.
                      </p>
                    </div>

                    <div className="referal-invite__section">
                      <div className="referal-invite__title">Ваш инвайт-ссылка</div>
                      <div className="referal-invite__invite" onClick={() => Copy()}>
                        <Input
                          readOnly
                          value={"https://standoff-case.ru/invite/" + payload.user.code}
                          width="100%"
                          className="referal-invite__input"
                          icon={<img className="referal-invite__copy icon" src={CopyImage} alt="copy icon" />}
                        />
                      </div>
                    </div>

                    <div className="referal-invite__section">
                      <div className="referal-invite__title">Есть инвайт-код?</div>
                      <form className="referal-invite__row" onSubmit={ActivateCode}>
                        <Input className="referal-invite__input" name="invite-code" width="100%" placeholder="Введите инвайт-код" />
                        <Button className="referal-invite__button">Активировать</Button>
                      </form>
                      <p className="referal-invite__desc">
                        Инвайт-код можно получить от друга и ввести лишь 1 раз. Вы не можете вводить свой код.
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </BranchContainer>
            <BranchContainer>
              <BranchHeader title="Доступные уровни" desc="Соси жопу" />
              <div className="referal-levels">
                {payload.lvls.map((lvl, index) => (
                  <div className="referal-levels__level" key={"level_" + index}>
                    <img src={getRankImage(index + 1)} alt="level image" className="referal-levels__image"/>
                    <div className="referal-levels__point">{lvl.exp} рефералов</div>
                    <p className="referal-levels__bonus">
                      {lvl.percent}% от пополнения <br />
                      {lvl.money.toPrice()} получаю
                    </p>
                  </div>
                ))}
              </div>
            </BranchContainer>
            <BranchContainer>
              <BranchHeader title="Ваши рефералы" desc="Зарабатывай больше" />
              <div className="referal__referals">
                <Table thead="Место, Пользователь, Вложено, Получено вами">
                  {payload.list.map((user, index) => (
                    <tr key={"user_" + index}>
                      <td>#{index + 1}</td>
                      <TableUser {...user}></TableUser>
                      <td>{user.allbalance.toPrice()}</td>
                      <td>{user.referal_balance.toPrice()}</td>
                    </tr>
                  ))}
                </Table>
              </div>
            </BranchContainer>
          </BranchSection>
        )
      }}
    </QueryWithCover>
  )
}
