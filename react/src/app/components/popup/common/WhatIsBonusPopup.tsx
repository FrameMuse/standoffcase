/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Icon from "app/components/UI/Icon";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";

export default function WhatIsBonusPopup() {
  return (
    <PopupDefaultLayout width="65em">
      <PopupArticle title="Что такое бонусный баланс?">
        <em>
          <Icon name="b" /> <span>- Бонусный баланс, который начисляется в размере 10% от открытых кейсов за рубли.
          Кейсы за бонусы можно открыть на главной странице в теме "Бонусные кейсы"</span>
        </em>
      </PopupArticle>
    </PopupDefaultLayout>
  )
}
