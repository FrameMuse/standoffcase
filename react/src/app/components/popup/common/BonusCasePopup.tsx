/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import usePopupContext from "../../../../resources/hooks/usePopupContext";
import { getCaseImage } from "resources/utils";

export default function BonusCasePopup(props: { time: string }) {
  const { Resolve } = usePopupContext()
  return (
    <div style={{ display: "grid" }}>
      <img src={getCaseImage(1)} style={{ height: "20em", margin: "-10em auto 0", transform: "scale(1)" }} />
      <PopupDefaultLayout rowGap="3.5em">
        <PopupArticle title="Бонусный кейс" type="center">
          <em>
            Это бесплатный кейс который  появляется каждые 2 часа в случайном <br />
          месте среди всех кейсов. Всего для открытиядоступно 100 кейсов <br />
          которые поялвяются на сайтекаждые 2 часа. <br />
          </em>
        </PopupArticle>
        <div className="timer" style={{ margin: "auto" }}>
          <div className="timer__entry">01</div>
          <div className="timer__spliiter">:</div>
          <div className="timer__entry">03</div>
          <div className="timer__spliiter">:</div>
          <div className="timer__entry">54</div>
        </div>
      </PopupDefaultLayout>
    </div>
  )
}
