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
import { classWithModifiers, inter } from "resources/utils"
import Button from "app/components/UI/Button"
import useTranslation from "resources/hooks/useTranslation"
import AuthPopup from "./AuthPopup"
import { useSelector } from "react-redux"
import MutuableQuery from "app/components/other/MutuableQuery"
import { fetchOnetimeBonus, getActionT } from "app/api/actions"

export default function BonusSinglePopup() {
  const { article, tasks } = useTranslation(trans => trans.popup.bonusSingle)
  const user = useSelector(state => state.user)
  if (!user.authed) {
    return <AuthPopup />
  }
  return (
    <PopupDefaultLayout {...article} rowGap="3.5em" width="65em">
      <div className="bonus-single">
        <MutuableQuery action={fetchOnetimeBonus}>
          {({ payload }) => {
            type asd = "vkSub" | "vkSms" | "instagram" | "telegram" | "youtube" | "market"
            const list = payload.list.reduce<{
              [x in asd]: getActionT<typeof fetchOnetimeBonus>["list"][0]
            }>((result, list) => ({ ...result, [list.name]: list }), {} as any)
            return (
              <div className="bonus-single__container">
                <BonusTask {...tasks?.identifyWithVk} reward={list.vkSms.value} type={list.vkSub.done ? "complete" : "available"} onClick={() => { }} />
                <BonusTask {...tasks?.subscribeVK} reward={list.vkSub.value} type="disabled" onClick={() => { }} />
                <BonusTask {...tasks?.subscribePUSH} reward={list.instagram.value} type="complete" onClick={() => { }} />
                <BonusTask {...tasks?.subscribeTG} reward={list.telegram.value} type="complete" onClick={() => { }} />
                <BonusTask {...tasks?.subscribeYT} reward={list.youtube.value} type="available" onClick={() => { }} />
                <BonusTask {...tasks?.subscribeINST} reward={list.instagram.value} type="available" onClick={() => { }} />
              </div>
            )
          }}
        </MutuableQuery>
      </div>
    </PopupDefaultLayout>
  )
}

interface BonusTaskProps {
  title?: string
  reward?: number // Actually number
  fallback?: string
  buttonName?: string
  buttonName2?: string
  onClick(): void
  type: "disabled" | "available" | "complete"
}

function BonusTask(props: BonusTaskProps) {
  const completeText = "Задание выполнено"
  return (
    <div className="bonus-task">
      <div className="bonus-task__top">
        <div className={classWithModifiers("bonus-task__circle", [props.type])}>
          {props.type === "complete" ? (
            <SVGCheckMark />
          ) : (
            <SVGCrossMark />
          )}
        </div>
        <h3 className="bonus-task__title">{inter(props.title)}</h3>
      </div>
      <div className="bonus-task__bottom">
        {props.type === "disabled" && props.fallback && (
          <p className="bonus-task__text">{props.fallback}</p>
        )}
        {props.type !== "disabled" && (
          <Button
            className={classWithModifiers("bonus-task__button", [props.type])}
            disabled={props.type === "complete"}
            onClick={props.onClick}
          >
            {props.type === "available" && props.buttonName}
            {props.type === "complete" && completeText}
          </Button>
        )}
        {props.type === "available" && (
          <label className="bonus-task__reward">{props.reward?.toPrice()}</label>
        )}
      </div>
    </div>
  )
}
