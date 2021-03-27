/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/bonus-box.scss"
// STAFF
import Button from "../../app/components/UI/Button";
import { getBonusImage } from "../../resources/utils";
import { QuestionMark } from "./index";
import Hint from "../../app/components/UI/Hint";

function DetailBonusBox(props: { id: number, onClick?: () => void }) {
  return (
    <div className="detail-bonus">
      <div className="detail-bonus__container">
        <div className="detail-bonus__header">
          {props.onClick && (
            <Button className="detail-bonus__button" onClick={props.onClick}>Получить</Button>
          )}
          <div className="detail-bonus-terms">
            <div className="detail-bonus-terms__link">
              <span>Условия </span>
              <QuestionMark />
            </div>
            <Hint y="2em">
              <BonusTerms />
            </Hint>
          </div>
        </div>
        <img src={getBonusImage(props.id)} alt="bonus" className="detail-bonus__image" />
        <div className="detail-bonus__text">+10% к пополнению</div>
      </div>
    </div>
  );
}

function BonusTerms() {
  return (
    <div className="detail-bonus-terms__list">
      <li className="detail-bonus-terms__term">
        Дроп доступен
        при минимальном
        пополнении
        на 250₽
      </li>
      <li className="detail-bonus-terms__term">Мин. цена 50₽</li>
      <li className="detail-bonus-terms__term">
        Дроп можно
        использовать
        в апгрейдах
      </li>
    </div>
  )
}

export default DetailBonusBox
