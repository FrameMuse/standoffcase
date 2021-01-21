/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BrowserRouter, HashRouter, Route, Switch } from "react-router-dom";
import Branch, { BranchContainer, BranchHeader, BranchLink, BranchNav, BranchSidebar } from "../../app/components/formatting/branch";
import Button from "../../app/components/UI/Button";
import Price from "../../app/helpers/Price";
import Contracts from "./contracts";
import Deposits from "./deposits";
// Pages
import Inventory from "./inventory";
import Upgrades from "./upgrades";
// SCCS
// import "../../assets/scss/views/profile/branch.scss"

export default function ProfileBranch() {
  const price = new Price(562.569123)
  return (
    <Branch className="profile-branch">
      <HashRouter hashType="hashbang">
        <BranchSidebar>
          <BranchHeader reverse title={price.toString()} desc="Баланс:">
            <Button padding="1.5em 2.5em" color="green">Пополнить баланс</Button>
          </BranchHeader>
          <BranchContainer>
              <BranchNav>
                <BranchLink status="28">Предметы</BranchLink>
                <BranchLink to="contracts" status="13">Контракты</BranchLink>
                <BranchLink to="fights" status="8">Сражения</BranchLink>
                <BranchLink to="upgrades" status="12">Апгрейды</BranchLink>
                <BranchLink to="bonuses">Бонусы</BranchLink>
                <BranchLink to="deposits">История пополнений</BranchLink>
                <BranchLink to="withdraws">История выводов</BranchLink>
              </BranchNav>
              <BranchNav>
                <BranchLink to="settings">Настройки</BranchLink>
                <BranchLink to="referal">Реферальная система</BranchLink>
              </BranchNav>
              <BranchNav>
                <BranchLink to="exit">Выйти</BranchLink>
              </BranchNav>
          </BranchContainer>
        </BranchSidebar>

        <Switch>
          <Route exact path="/" render={props => <Inventory />} />
          <Route exact path="/contracts" render={props => <Contracts />} />
          <Route exact path="/upgrades" render={props => <Upgrades />} />
          <Route exact path="/deposits" render={props => <Deposits />} />
        </Switch>
      </HashRouter>
    </Branch>
  )
}
