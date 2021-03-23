/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { LocalPopup } from "../../../controllers/Popup";
import Button from "../../UI/Button";
import { BulletPointsContainer } from "../../UI/BulletPointsContainer";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import usePopupContext from "../../../../resources/hooks/usePopupContext";

export default function WeaponRejectedPopup() {
  const { Resolve } = usePopupContext()
  return (
    <PopupDefaultLayout width="65em" rowGap="3.5em">
      <PopupArticle title="Ваш предмет возвращён!">
        <em>Из-за ошибки вывода вашего скина с сайта “отклонить”, проверьте:</em>
      </PopupArticle>
      <BulletPointsContainer>
        <p>
          Точно ли вы выставили скин на рынок в игре, количество которого не более
          8000 рублей предложений, а так же правильное ли название скина вы
          написали в окне при выводе на сайте!
        </p>
        <p>
          Так же проверьте, одинаковая ли аватарка установлена в вашем профиле
          на сайте и в самой игре Standoff 2, если нет, то установите иили замените её.
        </p>
      </BulletPointsContainer>
      <Button color="green" onClick={Resolve}>Я всё прочитал и понял</Button>
    </PopupDefaultLayout>
  )
}
