/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../../../resources/interfaces/user"
// SCSS
import "../../../assets/scss/components/table.scss"
import { Link } from "react-router-dom"

interface TableProps {
  thead: string
  children?: any
  theadExtra?: any
}

function Table({ thead, theadExtra, children }: TableProps) {
  return (
    <table className="usual-table">
      <thead>
        <tr>
          {thead.split(", ").map((th, key) => (
            <th key={"usual_table_thead_td_id_" + key}>{th}</th>
          ))}
        </tr>
        {theadExtra}
      </thead>
      <tbody>{children}</tbody>
    </table>
  )
}

export function TableUser(user: Pick<User, "id" | "photo" | "firstname" | "lastname">) {
  return (
    <td>
      <div className="usual-table__user">
        <img src={user.photo} alt="avatar" className="usual-table__avatar" />
        <span>{user.firstname} {user.lastname}</span>
        <Link className="ghost" to={"/profile/" + user.id} />
      </div>
    </td>
  )
}

export default Table
