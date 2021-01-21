/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import Table from "../../app/components/formatting/table";
import Price from "../../app/helpers/Price";

export default function Deposits() {
  const price = new Price(7800)
  return (
    <BranchSection>
      <BranchHeader title="История пополнений" desc="Историй операций с вашим балансом" />
      <BranchContainer>
        <Table thead="Номер, Способ, Дата, Сумма">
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
