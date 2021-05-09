/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../assets/scss/views/topbar.scss'
// STAFF
import LangSelector from '../../app/components/UI/LangSelector'
import Logo, { StandoffLogo } from '../../app/components/UI/Logo'
import TopbarProfile from './topbar_profile'
import Tumbler from 'app/components/UI/Tumbler'
import { QuestionMark } from 'views/wheel'
import Hint from 'app/components/UI/Hint'
import { useDispatch } from 'react-redux'
import { switchMode } from 'resources/reducers/modes'
import useTranslation from 'resources/hooks/useTranslation'

function Topbar() {
  const dispatch = useDispatch()
  const topbar = useTranslation(trans => trans.header.topbar)
  return (
    <div className="topbar">
      <div className="topbar__section">
        <StandoffLogo />
        <LangSelector />
        <div className="topbar-demo">
          <Tumbler type="1" onChange={state => dispatch(switchMode("demo", Boolean(state)))} />
          <span className="topbar-demo__text">{topbar.demo?.title}</span>
          <QuestionMark />
          <Hint y="4em" bottom>
            <p>
              {topbar.demo?.desc}
            </p>
          </Hint>
        </div>
      </div>
      <TopbarProfile />
    </div>
  )
}

export default Topbar
