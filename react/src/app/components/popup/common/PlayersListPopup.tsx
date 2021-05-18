/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { fetchGiveawayLoadMore } from "app/api/actions";
import MutuableQuery from "app/components/other/MutuableQuery";
import { PopupDefaultLayout } from "../PopupProvider";
import { PlayerListProps } from "./Bonus3kPopup";

export default function PlayersListPopup(props: PlayerListProps) {
  // use
  return (
    <PopupDefaultLayout>
      {/* <MutuableQuery action={fetchGiveawayLoadMore(offset)}>
        {({payload}) => (

        )}
      </MutuableQuery> */}
    </PopupDefaultLayout>
  )
}
