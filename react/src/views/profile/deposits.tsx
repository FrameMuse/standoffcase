/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import useTranslation from "resources/hooks/useTranslation";
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import Table from "../../app/components/formatting/table";
import Price from "../../app/helpers/Price";

export default function Deposits() {
  const trans = useTranslation(trans => trans.views.profile.branch.contracts)
  const price = new Price(7800)
  return (
    <BranchSection>
      <BranchHeader {...trans} />
      <BranchContainer>
        <Table thead={trans.menu || ""}>
          <tr>
            <td>#364565</td>
            <td>Яндекс.Деньги</td>
            <td>08.11.2020</td>
            <td className="green-color">{"+ " + price}</td>
          </tr>
          <tr>
            <td>#364565</td>
            <td>Яндекс.Деньги</td>
            <td>08.11.2020</td>
            <td className="green-color">{"+ " + price}</td>
          </tr>
          <tr>
            <td>#364565</td>
            <td>Яндекс.Деньги</td>
            <td>08.11.2020</td>
            <td className="green-color">{"+ " + price}</td>
          </tr>
          <tr>
            <td>#364565</td>
            <td>Яндекс.Деньги</td>
            <td>08.11.2020</td>
            <td className="green-color">{"+ " + price}</td>
          </tr>
        </Table>
      </BranchContainer>
    </BranchSection>
  )
}
