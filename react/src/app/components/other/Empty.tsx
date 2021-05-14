/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/error.scss"
// STAFF
import useTranslation from "resources/hooks/useTranslation";
import Button from "../UI/Button";
import BrowserHistory from "resources/stores/BrowserHistory";

export default function Empty({ children, onClick }: { children?: string; onClick?: () => void; }) {
  return (
    <div className="error">
      <div className="error__title">Упс, ничего :\</div>
      <div className="error__desc">Как видно - ничего нету</div>
      {/* {children && <p className="error__desc">{children}</p>} */}
      <Button color="green" padding="1.25em 2em" onClick={() => onClick?.() || BrowserHistory.push("/")}>{children || "На главную"}</Button>
    </div>
  );
}
