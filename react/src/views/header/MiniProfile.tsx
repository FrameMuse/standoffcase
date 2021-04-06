/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/mini-profile.scss"
// SVG
import { ReactComponent as BellSVG } from "../../assets/svg/bell.svg"
import { ReactComponent as ExitSVG } from "../../assets/svg/exit.svg"
// STAFF
import Status from "../../app/components/UI/Status"
import { User } from "../../resources/interfaces/user"
import { Link } from "react-router-dom"
import Newsboard, { NewsboardElementProps } from "./Newsboard"
import { useEffect, useState } from "react"
import { ClientAPI } from "../../app/api/client"
import { fetchNewsList } from "../../app/api/actions"
import useTranslation from "../../resources/hooks/useTranslation"
import LevelImage from "app/components/UI/LevelImage"
import useCacheQuery from "resources/hooks/useCacheQuery"

function MiniProfile(user: User) {
  return (
    <div className="mini-profile">
      <ProfileBell />
      <div className="mini-profile__image">
        <img src={user.photo} alt="user avatar" className="mini-profile__avatar" />
        <div className="mini-profile__level">
          <LevelImage type="filled" level={user.lvl} />
        </div>
        <Link className="ghost" to="/profile" />
      </div>
      <div className="mini-profile__icon" onClick={() => window.location = "https://api.standoff-case.ru/auth/logout" as any}>
        <ExitSVG />
      </div>
    </div>
  )
}

function ProfileBell() {
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(true)
  const [list, setList] = useState<NewsboardElementProps[]>([])

  const translation = useTranslation()

  useEffect(() => {
    setLoading(true)
    ClientAPI
      .query(fetchNewsList(translation.langCode))
      .then(({ payload }) => {
        if (!payload) return

        setLoading(false)
        setList(payload)
      })
  }, [translation])

  return (
    <>
      <div className="mini-profile__icon" onClick={() => setShow(!show)}>
        <BellSVG />
        <Status active={Boolean(list.length)} />
      </div>
      {show && <Newsboard list={list} />}
    </>
  )
}

export default MiniProfile

