/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../resources/utils";
import { User } from "../../resources/interfaces/user";
import { ReactComponent as SVGBG } from "../../assets/svg/pieces.svg";

interface TopPlaceProps {
  user: Pick<User, "photo" | "firstname" | "lastname"> & {
    profit: number
    cases: number
    contracts: number
    battles: number
  };
  place: 1 | 2 | 3 | "1" | "2" | "3" | undefined;
}

function TopPlace({ user, place }: TopPlaceProps) {
  const colors = ["yellow", "silver", "bronze"];
  const placeColor = place && colors[+place - 1];
  return (
    <div className={classWithModifiers("top-place", [placeColor])}>
      <h3 className="top-place__title">{place} место</h3>
      <div className="top-place__avatar">
        <div className="top-place__bg">
          <SVGBG color="currentColor" />
        </div>
        <img src={user.photo} alt="user's avatar" className="top-place__image" />
      </div>
      <div className="top-place__user">
        <div className="top-place__name">{user.firstname} {user.lastname}</div>
        <div className="top-place__price">{user.profit.toPrice()}</div>
      </div>
      <div className="top-place-entries">
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">{user.cases.toLocaleString()}</div>
          <div className="top-place-entries__key">Кейсов</div>
        </div>
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">{user.contracts.toLocaleString()}</div>
          <div className="top-place-entries__key">Контрактов</div>
        </div>
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">{user.battles.toLocaleString()}</div>
          <div className="top-place-entries__key">Сражений</div>
        </div>
      </div>
    </div>
  );
}

export default TopPlace
