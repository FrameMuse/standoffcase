/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { getBonusImage } from "../../../../resources/utils";
import { PopupDefaultLayout, PopupText } from "../PopupProvider";

export default function WheelBonusPopup(props: { id: number }) {
  return (
    <PopupDefaultLayout width="62em" rowGap="2.5em">
      <h2>Случайный нож при пополнении от 3 000 Р</h2>
      <PopupText style={{ display: "flex", alignItems: "center" }}>
        <img height="125px" src={getBonusImage(props.id)} alt="bonus" />
        Данный бонус содержит в себе бесплатное открытие 2 рандомных кейсов,которые
        Вы получите после пополнения баланса более чем на 250 руб. Найти их и открыть
        Вы сможете на главной странице сайта!
      </PopupText>
    </PopupDefaultLayout>
  )
}
