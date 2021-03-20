/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { getUserContracts } from "../../app/api/actions";
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import Loader from "../../app/components/other/Loader";
import ContractBox from "../../app/components/Standoff/ContractBox";
import Button from "../../app/components/UI/Button";
import ButtonTool from "../../app/components/UI/ButtonTool";
import Skeleton from "../../app/skeletons/skeleton";
import useCacheQuery from "../../resources/hooks/useCacheQuery";
import { User } from "../../resources/interfaces/user";
import BrowserHistory from "../../resources/stores/BrowserHistory";
  // import contract from "../contract";

export default function Contracts({ user }: { user: User }) {
  const history = useHistory()
  const { error, loading, payload } = useCacheQuery(getUserContracts(user.id))
  return (
    <BranchSection>
      <BranchHeader title="Контракты" desc={payload?.total ? payload.total + " созданных контракта" : <Skeleton width="15em" />}>
        <Button onClick={() => BrowserHistory.push("/contract")}>Новый контракт</Button>
      </BranchHeader>
      <BranchContainer>
        <div className="contract-container">
          {loading ? <Loader /> : payload?.data?.map((contract, index) => (
            <ContractBox key={"contract_" + index} {...contract} weapon={contract.win_item} list={contract.item_list.map(item => item.item_id)} />
          ))}
        </div>
      </BranchContainer>
    </BranchSection>
  )
}
