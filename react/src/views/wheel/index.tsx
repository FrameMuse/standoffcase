/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/wheel.scss"
// STAFF
import { fetchWheelItems } from "../../app/api/actions";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import WheelInventory from "./WheelInventory";
import WheelPage from "./WheelPage";
import useTranslation from "../../resources/hooks/useTranslation";
import { WheelContext } from "./WheelContext";

export default () => {
  useTranslation() // For WheelPage Component
  return (
    <QueryWithCover action={fetchWheelItems}>
      {payload => (
        <WheelContext.Provider value={payload}>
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
            <WheelInventory />
          </div>
        </WheelContext.Provider>
      )}
    </QueryWithCover>
  );
}
