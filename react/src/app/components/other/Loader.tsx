/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import "../../../assets/scss/components/loader.scss"

import { useEffect, useState } from "react";
import Logo from "../UI/Logo";
import { delay } from "../../../resources/utils";
import Anime from "../../controllers/Anime";

export default function Loader() {
  const [filled, setFilled] = useState(30);
  
  useEffect(() => {
    const anime = new Anime(() => setFilled(filled => filled + 1));
    
    setFilled(30)

    anime.start(5, 50)
      .then(() => anime.start(10, 50))
      .then(() => anime.start(10, 50))
      .then(() => anime.start(10, 50))
      .then(() => delay(100))
      .then(() => anime.start(10, 100))
      .then(() => delay(250))
      .then(() => anime.start(10, 150))
      .then(() => delay(500))
      .then(() => anime.start(10, 250))
      .then(() => delay(500))
      .then(() => anime.start(1000, 14000))

    return () => {
      anime.unsubscribe()
    }
  }, []);

  return (
    <div className="loader">
      <Logo unlink />
      <div className="loader-container">
        <div className="loader-progress">
          <div className="loader-progress__line" style={{ width: filled + "%" }} />
        </div>
        <span className="loader__percent">{filled}%</span>
      </div>
    </div>
  );
}
