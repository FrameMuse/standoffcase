/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/views/mobile-app.scss"
// STAFF
import { ViewProps } from "resources/interfaces/router"
import ARKPNG from "assets/images/mobile-app/AKR.png"
import ButterflyPNG from "assets/images/mobile-app/butterfly.png"
import GlovesPNG from "assets/images/mobile-app/gloves.png"
import IPhonePNG from "assets/images/mobile-app/iphone.png"
import AppstorePNG from "assets/images/mobile-app/appstore.png"
import CardsSmoothPNG from "assets/images/mobile-app/cards_smooth.png"
import { StandoffLogo } from "app/components/UI/Logo"

export default (props: ViewProps) => {
  return (
    <div className="mobile-app">
      <div className="background">

        <p className="oncenter">
          <StandoffLogo />
        </p>
        <div><span className="fontcolor">
          <p>Standoff 2 Case Simulator - это приложение симулятора кейсов от популярного сайта StandoffCase по открытию настоящих кейсов из игры Standoff 2!</p>
          <p>Хочешь открывать кейсы бесплатно и сразиться с другими игроками в топе лучших по окупаемости?</p>
          <p>Тогда устанавливай приложение через Google Play!</p>
        </span></div>

        <div>

          <div className="layer1">
            <img src={IPhonePNG} width="600" className="onpagecenter" />
          </div>

          <div>
            <img src={ButterflyPNG} className="smallimages butterfly" />
            <img src={GlovesPNG} className="smallimages gloves" />
            <img src={ARKPNG} className="AKR" />
            <img src={CardsSmoothPNG} className="blured" />
          </div>

          <div>
            <img src={AppstorePNG} className="appstore" />
          </div>

        </div>

      </div>
    </div>
  )
}