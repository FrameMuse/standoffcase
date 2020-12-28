/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Popup from "../app/controllers/Popup"

function PopupModal() {
  // @ts-ignore
  window.Popup = Popup
  return (
    <div className="popup">
      <div className="popup__inner">
        <div className="popup-content">

          <div className="popup-content__header">
            <h2>Попополнение баланса</h2>
          </div>

          <div className="popup-content__body"></div>
        </div>
      </div>
    </div>
  )
}

export default PopupModal
