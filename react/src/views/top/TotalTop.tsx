/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import TopPlace from "./TopPlace";
import Table, { TableUser } from "../../app/components/formatting/table";
import { fetchTotalTop } from "../../app/api/actions";
import QueryWithCover from "app/components/other/QueryWithCover";
import { Fragment } from "react";
import useTranslation from "resources/hooks/useTranslation";

export function TotalTop() {
  const top = useTranslation(trans => trans.views.top)
  return (
    <QueryWithCover action={fetchTotalTop}>
      {({ payload }) => (
        <Fragment>
          <div className="top__places">
            <TopPlace user={payload.users[0]} place="1" />
            <TopPlace user={payload.users[1]} place="2" />
            <TopPlace user={payload.users[2]} place="3" />
          </div>
          <div className="top__table">
            <Table thead={top.table?.menu || "Not translated"}>
              {payload.users.map((user, index) => index > 2 && (
                <tr key={"user_" + user.id}>
                  <td>#{index + 1}</td>
                  <TableUser {...user} />
                  <td>{user.cases}</td>
                  <td>{user.contracts}</td>
                  <td>{user.upgrades}</td>
                  <td>{user.battles}</td>
                  <td>{user.profit.toPrice()}</td>
                </tr>
              ))}
            </Table>
          </div>
        </Fragment>
      )}
    </QueryWithCover>
  );
}
