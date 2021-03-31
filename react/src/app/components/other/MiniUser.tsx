/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/mini-user.scss"
// STAFF
import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { LevelInfo, Person } from '../../../resources/interfaces/user'
import { classWithModifiers } from '../../../resources/utils'
import LevelImage from "../UI/LevelImage"

export default function MiniUser({ user: EUser }: { user?: Person & LevelInfo }) {
  const user = useSelector(state => ({ ...state.user, ...EUser }))
  return (
    <div className="mini-user">
      <div className="mini-user__image">
        <img src={user.photo} alt="user photo" className="mini-user__photo" />
        <MiniLevel level={user.lvl} />
      </div>
      <div className="mini-user__info">
        <div className="mini-user__name">{user.getFullName()}</div>
        <Link className="mini-user__link" to="//google.com">Профиль ВК</Link>
      </div>
    </div>
  )
}

interface MiniUserTemplateProps {
  user: Person
  status?: string
}

export function MiniUserTemplate({ user, status }: MiniUserTemplateProps) {
  return (
    <div className="mini-user">
      <div className="mini-user__image">
        <img src={user.photo} alt="avatar" className="mini-user__photo" />
      </div>
      <div className="mini-user__info">
        <div className="mini-user__name">{user.firstname} {user.lastname}</div>
        {status && <div className="mini-user__status">{status}</div>}
      </div>
    </div>
  )
}

export function MiniLevel({ relative, level }: { relative?: true; level: number }) {
  return (
    <div className={classWithModifiers("mini-level", [relative && "relative"])}>
      <span className="mini-level__level">
        <LevelImage level={level} />
      </span>
    </div>
  )
}
