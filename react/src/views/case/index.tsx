/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/page";
import { ViewProps } from "../../resources/interfaces/router";
import CasePage from "./CasePage";

export default (props: ViewProps<{ caseId: any }>) => {
  // useQuery("/case/" + props.match.params.case_id)
  return (
    <main>
      <Article title="Крутой кейс" type="center">
        Это <em>грёбанный</em> кейс
      </Article>
      <CasePage {...props} />
    </main>
  );
}
