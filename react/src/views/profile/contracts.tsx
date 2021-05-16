/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import MutuableQuery, { useContextQuery } from "app/components/other/MutuableQuery";
import { useContext } from "react";
import { getUserContracts, getUserStats } from "../../app/api/actions";
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import Loader from "../../app/components/other/Loader";
import ContractBox from "../../app/components/Standoff/ContractBox";
import Button from "../../app/components/UI/Button";
import Skeleton from "../../app/skeletons/skeleton";
import useMutableQuery from "../../resources/hooks/useCacheQuery";
import { User } from "../../resources/interfaces/user";
import BrowserHistory from "../../resources/stores/BrowserHistory";

export default function Contracts({ user }: { user: User }) {
  const { payload: profile } = useContextQuery<ReturnType<typeof getUserStats>, null>()
  const contractsCount = profile?.rewards?.contracts
  return (
    <BranchSection>
      <BranchHeader title="Контракты" desc={contractsCount ? contractsCount + " созданных контракта" : <Skeleton width="15em" />}>
        <Button onClick={() => BrowserHistory.push("/contract")}>Новый контракт</Button>
      </BranchHeader>
      <BranchContainer>
        <MutuableQuery action={getUserContracts(user.id)}>
          {({ payload }) => (
            <div className="contract-container">
              {payload.data.map((contract, index) => (
                <ContractBox key={"contract_" + index} {...contract} item={contract.win_item} weaponList={contract.item_list} />
              ))}
            </div>
          )}
        </MutuableQuery>
      </BranchContainer>
    </BranchSection>
  )
}
