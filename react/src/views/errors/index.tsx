/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import BonusCasePopup from "app/components/popup/common/BonusCasePopup";
import LevelDescPopup from "app/components/popup/common/LevelDescPopup";
import Table from "../../app/components/formatting/table";
import BonusContestPopup from "../../app/components/popup/common/BonusContestPopup";
import WeaponRejectedPopup from "../../app/components/popup/common/WeaponRejectedPopup";
import WhatIsBonusPopup from "../../app/components/popup/common/WhatIsBonusPopup";
import WheelBonusPopup from "../../app/components/popup/common/WheelBonusPopup";
import WithdrawPopup from "../../app/components/popup/common/WithdrawPopup";
import Button from "../../app/components/UI/Button";
import Popup from "../../app/controllers/Popup";
import { WeaponDropProps } from "../../resources/interfaces/weapon";

const weaponDrop: WeaponDropProps = {
  id: 12,
  type: 0,
  status: 0,
  item: {
    hidden: 0,
    id: 11,
    name: "asd", price: 2, subname: "asd", class_name: "uncommon",
    StatTrack: 1
  }
}

export default () => (
  <div style={{ padding: "2.5em 25%" }}>
    <Table thead="Название окна, Открыть окно">
      <tr><td>BonusContestPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(BonusContestPopup)}>Открыть</Button></td></tr>
      <tr><td>WeaponRejectedPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(WeaponRejectedPopup)}>Открыть</Button></td></tr>
      <tr><td>WhatIsBonusPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(WhatIsBonusPopup)}>Открыть</Button></td></tr>
      <tr><td>WheelBonusPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(WheelBonusPopup, { id: 10 })}>Открыть</Button></td></tr>
      <tr><td>WithdrawPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(WithdrawPopup, { weaponDrop, onWithdraw() { } })}>Открыть</Button></td></tr>
      <tr><td>BonusCasePopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(BonusCasePopup, { time: "123" })}>Открыть</Button></td></tr>
      <tr><td>LevelDescPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(LevelDescPopup)}>Открыть</Button></td></tr>
      {/* <tr><td>BonusContestPopup</td><td><Button style={{ marginLeft: "auto" }} color="blue" onClick={() => Popup.open(BonusContestPopup)}>Открыть</Button></td></tr> */}
    </Table>
    <Table thead="Код ошибки, Описание">
      <tr><td>100</td><td>Данный кейс не доступен.</td></tr>
      <tr><td>101</td><td>Открыть за 1 раз можно только от 1-го до 5-ти кейсов.</td></tr>
      <tr><td>102</td><td>Данный кейс доступен от 10 уровня.</td></tr>
      <tr><td>103</td><td>Данный кейс доступен от 15-ти приглашённых пользователей.</td></tr>
      <tr><td>104</td><td>Данный кейс будет доступен через data sec.</td></tr>
      <tr><td>105</td><td>Вступите в нашу группу Вконтакте, чтобы открыть кейс.</td></tr>
      <tr><td>106</td><td>Разрешите сообщения от нашей группы Вконтакте, чтобы открыть кейс.</td></tr>
      <tr><td>107</td><td>Данный кейс могут открыть только пользователи которые авторизовались через Вконтакте.</td></tr>
      <tr><td>108</td><td>У вас доступно только data открытий данного кейса.</td></tr>
      <tr><td>109</td><td>У данного кейса осталось data открытий.</td></tr>
      <tr><td>110</td><td>Ошибка проверки.</td></tr>
      <tr><td>111</td><td>Выполните условия для данного кейса.</td></tr>
      <tr><td>112</td><td>Данный кейс можно открыть только 1 раз, ожидайте перезагрузки кейса.</td></tr>

      <tr><td>200</td><td>Недостаточно средств.</td></tr>
      <tr><td>201</td><td>Ошибка при продаже вещи 1.</td></tr>
      <tr><td>202</td><td>За 1 раз можно продать только от 1-ого до 5-ти предметов.</td></tr>
      <tr><td>203</td><td>Не найдены предметы для продажи.</td></tr>
      <tr><td>204</td><td>Реферальный код менее 3-х символов.</td></tr>
      <tr><td>205</td><td>Реферальный код уже занят.</td></tr>
      <tr><td>206</td><td>Реферальный код не найден.</td></tr>
      <tr><td>207</td><td>Вы не можете активировать свой реферальный код.</td></tr>
      <tr><td>208</td><td>Максимум 5 открытых тикетов.</td></tr>
      <tr><td>209</td><td>Тикет не найден.</td></tr>
      <tr><td>210</td><td>Минимум data символов.</td></tr>
      <tr><td>211</td><td>Максимум data символов.</td></tr>
      <tr><td>212</td><td>Ошибка при загрузке инвентаря 1.</td></tr>
      <tr><td>213</td><td>Пользователь не найден.</td></tr>
      <tr><td>214</td><td>Ошибка при загрузке инвентаря 2.</td></tr>
      <tr><td>215</td><td>Можно загружать только изображения (.png, .jpg, .heic, .jpeg).</td></tr>
      <tr><td>216</td><td>Требуется авторизация.</td></tr>
      <tr><td>217</td><td>Введите числовое значение суммы.</td></tr>
      <tr><td>218</td><td>Минимальная сумма пополнения data руб.</td></tr>
      <tr><td>219</td><td>Не выбран способ пополнения</td></tr>
      <tr><td>220</td><td>Вы уже активировали реферальный код.</td></tr>
      <tr><td>221</td><td>Вы уже получали сегодня демо баланс.</td></tr>

      <tr><td>300</td><td>Сражение не найдено.</td></tr>
      <tr><td>301</td><td>Сражение уже началось.</td></tr>

      <tr><td>303</td><td>Вы не можете отклонить не своё сражение.</td></tr>

      <tr><td>400</td><td>В контракте можно использовать только от 3-х до 8-ми предметов.</td></tr>
      <tr><td>401</td><td>Не найден предмет для контракта, попробуйте позже.</td></tr>


      <tr><td>501</td><td>Предмет для апгрейда не найден.</td></tr>
      <tr><td>502</td><td>Ошибка при апгрейде 1.</td></tr>
      <tr><td>503</td><td>Не выбран предмет для получения.</td></tr>
      <tr><td>504</td><td>Максимальный шанс для апгрейда равен 75%.</td></tr>

      <tr><td>600</td><td>Предмет для вывода не найден.</td></tr>
      <tr><td>601</td><td>Выберите свой предмет для вывода.</td></tr>
      <tr><td>602</td><td>Выбранный предмет недоступен для вывода.</td></tr>
      <tr><td>603</td><td>Данный предмет недоступен для вывода так как его цена на рынке ниже 25 голды.</td></tr>
      <tr><td>604</td><td>Выберите название предмета.</td></tr>
      <tr><td>605</td><td>Установите аватар standoff 2.</td></tr>

      <tr><td>700</td><td>Вращение будет доступно через data sec.</td></tr>
      <tr><td>701</td><td>Вы уже активировали 1 промокода за день, попробуйте завтра!</td></tr>
      <tr><td>702</td><td>Промокод не найден!</td></tr>
      <tr><td>703</td><td>Достигнут лимит активаций данного промокода!</td></tr>
      <tr><td>704</td><td>Вы уже активировали этот промокод!</td></tr>
      <tr><td>705</td><td>Бонус не найден в инвентаре!</td></tr>
      <tr><td>706</td><td>Бонус временно нельзя активировать!</td></tr>
      <tr><td>707</td><td>Данный бонус можно использовать только при пополнении баланса!</td></tr>
      <tr><td>708</td><td>Вы уже активировали бонус такого типа, используйте его!</td></tr>
      <tr><td>709</td><td>У Вас уже имеются бонусные предметы для контракта!</td></tr>
    </Table>
  </div>
)
