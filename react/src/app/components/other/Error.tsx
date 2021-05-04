/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/error.scss"
// STAFF
import useTranslation from "resources/hooks/useTranslation";
import Button from "../UI/Button";

export default function Error({ text, code, onClick }: { text?: string; code?: number; onClick?: () => void; }) {
  const notifies = useTranslation(trans => trans.notifies)
  return (
    <div className="error">
      <div className="error__title">Ошибка</div>
      {text && <p className="error__desc">{text}</p>}
      {code && (
        <p className="error__desc">
          Во время загрузки страницы <br />
          Произошла известная ошибка <span className="yellow-color">{notifies[code]}</span>
        </p>
      )}
      <Button color="green" padding="1.25em 2em" onClick={onClick}>Повторить</Button>
    </div>
  );
}
