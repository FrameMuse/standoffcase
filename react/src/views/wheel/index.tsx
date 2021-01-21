/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Button from "../../app/components/UI/Button";
import { ViewProps } from "../../resources/interfaces/router";
import WheelPage from "./WheelPage";

export default (props: ViewProps<{ wheelId: any }>) => {
  // useQuery("/case/" + props.match.params.case_id)
  return (
    <main>
      <div className="wheel-page">
        <div className="wheel-page-header">
          <h2 className="wheel-page-header__title">Колесо фортуны</h2>
          <p className="wheel-page-header__desc">
            Крути колесо фортуны бесплатно 1 раз в 5 дней или вводи секретный
            <br />
            код для открытия
          </p>
        </div>
        <WheelPage />
      </div>
    </main>
  );
}
