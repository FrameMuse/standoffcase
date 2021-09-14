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
import GooglePlayPNG from "assets/images/mobile-app/google_play.png"
import AppstorePNG from "assets/images/mobile-app/app_store.png"
import CardsSmoothPNG from "assets/images/mobile-app/cards_smooth.png"
import { StandoffLogo } from "app/components/UI/Logo"

export default (props: ViewProps) => {
  return (
    <div className="mobile-app">
      <div className="mobile-app__logo">
        <StandoffLogo />
      </div>
      <div className="mobile-app__description">
        <p>Standoff 2 Case Simulator - это приложение симулятора кейсов от популярного сайта StandoffCase по открытию настоящих кейсов из игры Standoff 2!</p>
        <p>Хочешь открывать кейсы бесплатно и сразиться с другими игроками в топе лучших по окупаемости?</p>
        <p>Тогда устанавливай приложение через Google Play!</p>
      </div>
      <div className="mobile-app-preview">
        <img src={IPhonePNG} width="600" className="mobile-app-preview__iphone" />

        <img src={ButterflyPNG} className="mobile-app-preview__butterfly" />
        <img src={GlovesPNG} className="mobile-app-preview__gloves" />
        <img src={ARKPNG} className="mobile-app-preview__AKR" />
        <img src={CardsSmoothPNG} className="mobile-app-preview__blured" />

      </div>
      <div className="mobile-app__links">
        <div>
          <img src={GooglePlayPNG} alt="google play" className="mobile-app__google-play" />
          <a href="https://play.google.com/store/apps/details?id=ru.standoff2.casesimulator" className="ghost" target="_blank" rel="noopener noreferrer" />
        </div>
        {/* <div>
          <img src={AppstorePNG} alt="app store" className="mobile-app__app-store" />
          <a href="#pukpuk" className="ghost"></a>
        </div> */}
      </div>
    </div>
  )
}