/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Icon from "../../app/components/UI/Icon";
import "../../assets/scss/components/social-nets.scss"

export default function SocialNets() {
  return (
    <div className="social-nets">
      <div className="social-nets__item">
        {/* <span className="social-nets__icon icon" /> */}
        <Icon name="tg" />
      </div>
      <div className="social-nets__item">
        <Icon name="inst" />
      </div>
      <div className="social-nets__item">
        <Icon name="vk" />
      </div>
      <div className="social-nets__item">
        <Icon name="yt" />
      </div>
      <div className="social-nets__item">
        <Icon name="steam" />
      </div>
    </div>
  )
}
