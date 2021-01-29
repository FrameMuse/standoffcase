/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../../../resources/interfaces/user"
// SCSS
import "../../../assets/scss/components/table.scss"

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

export function TableUser(user: Pick<User, "photo" | "firstname" | "lastname">) {
  return (
    <td>
      <div className="usual-table__user">
        <img src={user.photo} alt="user's avatar" className="usual-table__avatar" />
        <span>{user.firstname} {user.lastname}</span>
      </div>
    </td>
  )
}

export default Table
