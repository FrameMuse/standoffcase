/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Button from "../../UI/Button";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import usePopupContext from "../../../../resources/hooks/usePopupContext";

export default function ConfirmPopup({ onSubmit }: { onSubmit: Function }) {
  const { Resolve } = usePopupContext()
  return (
    <PopupDefaultLayout width="50em" rowGap="3.5em">
      <PopupArticle title="Подтверждение действия!">
        <em>Прежде чем Вы сможете продолжить подтвердите действие:</em>
      </PopupArticle>

      <Button color="green" onClick={() => (Resolve(), onSubmit())}>Подтвердить</Button>
    </PopupDefaultLayout>
  )
}
