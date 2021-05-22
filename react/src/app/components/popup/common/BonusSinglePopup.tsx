/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/popups/bonus-single.scss"
// IMAGES
import { ReactComponent as SVGCrossMark } from "assets/svg/crossmark.svg"
import { ReactComponent as SVGCheckMark } from "assets/svg/checkmark.svg"
// STAFF
import { PopupDefaultLayout } from "../PopupProvider"
import { classAssign, classWithModifiers, inter } from "resources/utils"
import Button from "app/components/UI/Button"
import useTranslation from "resources/hooks/useTranslation"
import AuthPopup from "./AuthPopup"
import { useSelector } from "react-redux"
import MutuableQuery from "app/components/other/MutuableQuery"
import { fetchOnetimeBonus } from "app/api/actions"
import { NotificationSubscribe } from "serviceWorker-firebase"
import { Link } from "react-router-dom"
import Popup from "app/controllers/Popup"

export default function BonusSinglePopup() {
  const { article } = useTranslation(trans => trans.popup.bonusSingle)
  const user = useSelector(state => state.user)
  if (!user.authed) return <AuthPopup />
  return (
    <PopupDefaultLayout {...article} rowGap="3.5em" width="65em">
      <div className="bonus-single">
        <MutuableQuery action={fetchOnetimeBonus}>
          {({ payload }) => {
            return (
              <div className="bonus-single__container">
                {payload.list.map(bonus => (
                  <BonusTask {...bonus} key={"bonus_" + bonus.id} />
                ))}
              </div>
            )
          }}
        </MutuableQuery>
      </div>
    </PopupDefaultLayout>
  )
}

export interface BonusTaskProps {
  id: number
  type: number
  name: "vkSub" | "vkSms" | "instagram" | "push" | "telegram" | "youtube" | "market" | "contract" | "battle" | "upgrade"
  value: number
  done: boolean
  link?: string
}

function BonusTask(props: BonusTaskProps) {
  const user = useSelector(state => state.user)
  const { tasks } = useTranslation(trans => trans.popup.bonusSingle)
  const task = tasks?.[props.name]
  let hasError: boolean | null = null
  let localLink = ""
  function submit() {
    switch (props.name) {
      case "push":
        NotificationSubscribe()
        break;

      case "battle":
      case "upgrade":
      case "contract":
        localLink = "/" + props.name
        break

      // case "vkSms":

      //   break;

      default:
        break;
    }
  }
  switch (props.name) {
    case "battle":
      localLink = "/battles"
      break
    case "upgrade":
    case "contract":
      localLink = "/" + props.name
      break

    default:
      break;
  }
  if (!tasks || !task) return null
  if (user.account_type > 0) hasError = true
  return (
    <div className="bonus-task">
      <div className="bonus-task__top">
        <div className={classWithModifiers("bonus-task__circle", [props.done && "done", hasError && "error"])}>
          {props.done ? <SVGCheckMark /> : <SVGCrossMark />}
        </div>
        <h3 className="bonus-task__title">{inter(task.title)}</h3>
      </div>
      <div className="bonus-task__bottom">
        {hasError && (
          <p className="bonus-task__text">{task.fallback}</p>
        )}
        {props?.link ? (
          <a
            href={props?.link}
            target="_blank"
            rel="noopener noreferrer"
            className={classAssign(["button", classWithModifiers("bonus-task__button", [props.done && "done"])])}
          >
            <span className="button__text">
              {!props.done && task.buttonName}
              {props.done && tasks.completeText}
            </span>
          </a>
        ) : localLink ? (
          <Link to={localLink} onClick={() => Popup.resolveAll()} className={classAssign(["button", classWithModifiers("bonus-task__button", [props.done && "done"])])}>
            <span className="button__text">
              {!props.done && task.buttonName}
              {props.done && tasks.completeText}
            </span>
          </Link>
        ) : (
          <Button
            className={classWithModifiers("bonus-task__button", [props.done && "done"])}
            disabled={props.done}
            onClick={submit}
          >
            {!props.done && task.buttonName}
            {props.done && tasks.completeText}
          </Button>
        )}
        {!hasError && !props.done && (
          <label className="bonus-task__reward">{props.value.toPrice()}</label>
        )}
      </div>
    </div>
  )
}
