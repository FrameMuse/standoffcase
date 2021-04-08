/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { fetchUpgrades } from "../../app/api/actions";
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import Button from "../../app/components/UI/Button";
import Skeleton from "../../app/skeletons/skeleton";
import BrowserHistory from "../../resources/stores/BrowserHistory";

export default function Upgrades() {
  const user = useSelector(state => state.user)
  const history = useHistory()
  return (
    <QueryWithCover requireAuth action={fetchUpgrades(user.id)}>
      {({ loading, payload }) => (
        <BranchSection>
          <BranchHeader title="Апгрейды" desc={loading ? <Skeleton width="10em" /> : "Вы совершили " + payload.total + " апгрейдов"}>
            <Button padding="1.75em 3em" onClick={() => BrowserHistory.push("/upgrade")}>Новый апгрейд</Button>
          </BranchHeader>
          <BranchContainer>
            <div className="upgrades-container">
              {payload.data.map((upgrade, index) => (
                <UpgradeBox key={"upgrade_" + index} {...upgrade} />
              ))}
            </div>
          </BranchContainer>
        </BranchSection>
      )}
    </QueryWithCover>
  )
}
