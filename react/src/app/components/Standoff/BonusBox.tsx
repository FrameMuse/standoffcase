/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/bonus-box.scss"
// IMAGE
import BonusImage from "../../../assets/images/item_500.png";
// STAFF
import Button from "../UI/Button";

export function BonusBox() {
  return (
    <div className="bonus-box">
      <div className="bonus-box__container">
        <img src={BonusImage} alt="bonus" className="bonus-box__image" />
        <p className="bonus-box__bonus">
          Рандомный кейс
          при пополнении
          от 200 ₽
        </p>
      </div>
      <Button className="bonus-box__button">Использовать</Button>
    </div>
  );
}
