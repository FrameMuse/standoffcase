/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/setup-avatar.scss"
// STAFF
import { useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchUploadAvatar } from "../../app/api/actions"
import { ClientAPI } from "../../app/api/client"
import Button from "../../app/components/UI/Button"
import { XHRSendForm } from "../../resources/utils/XHRSendForm"
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"

export default function Settings() {
  return (
    <BranchSection>
      <BranchHeader title="Настройки" desc="Настройки вашего профиля" />
      <BranchContainer>
        <SetupAvatar />
      </BranchContainer>
    </BranchSection>
  )
  return (
    <div className="profile-settings">
      <div className="profile-settings__section">
        <SetupAvatar />
      </div>
    </div>
  )
}

function SetupAvatar() {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const inputRef = useRef<HTMLInputElement | null>(null)
  function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file: File = event.target.files?.[0] as File

    if (file) {
      const standoff_photo = URL.createObjectURL(file);

      XHRSendForm<{ penis: number }>(new XMLHttpRequest, "/user/avatar/upload", { file }).then(() => {
        (new Image()).src = standoff_photo

        dispatch({
          type: "USER_INFO_UPDATE",
          payload: {
            standoff_photo
          }
        })
      })
    }
  }
  return (
    <div className="setup-avatar">
      <div className="setup-avatar__title">Установить аватарку</div>
      <p className="setup-avatar__desc">
        Для успешного вывода скина с сайта необходимо установить аватарку <br />
        как в вашем Standoff 2 аккаунте.
      </p>
      <div className="setup-avatar__bottom">
        <img src={user.getStandoffPhoto()} alt="user's standoff avatar" className="setup-avatar__image" />
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={uploadImage} />
        <Button className="setup-avatar__button" onClick={() => inputRef.current?.click()}>Загрузить изображение</Button>
      </div>
    </div>
  )
}
