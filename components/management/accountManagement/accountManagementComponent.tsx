import { HeaderSubPagesBackS1 } from "@components/tools/headers/headerSubPagesBackS1"
import { Tabs } from "antd"
import useTranslation from "next-translate/useTranslation"
import { useState } from "react"
import { AddDailyRestrictions_modal } from "./sections/modals/addDailyRestrictions_modal"
import { AddNewAccount_modal } from "./sections/modals/addNewAccount_modal"
import { AccountsListTable_table } from "./sections/tables/tableAccountsList"
import { DailyRestrictionsTable_table } from "./sections/tables/tableDailyRestrictions"
import { InitialBalanceTable_table } from "./sections/tables/tableInitialBalance"

import style from "./styles/managementsComponent.module.scss"

export const AccountManagementComponent = () => {
  const { t } = useTranslation("common")
  const [modalKey, setModalKey] = useState("1")

  const onChange = (key: string) => {
    setModalKey(key)
    console.log(key)
  }
  const items = [
    {
      key: "1",
      label: "Daily Restrictions",
      children: <DailyRestrictionsTable_table />,
    },
    {
      key: "2",
      label: "Accounts List",
      children: <AccountsListTable_table />,
    },
    {
      key: "3",
      label: "Initial Balance",
      children: <InitialBalanceTable_table />,
    },
    {
      key: "4",
      label: "Balance Sheet",
      children: <DailyRestrictionsTable_table />,
    },
    {
      key: "5",
      label: "Detailed Trial Balane",
      children: <DailyRestrictionsTable_table />,
    },
    {
      key: "6",
      label: "Trial Balance",
      children: <DailyRestrictionsTable_table />,
    },
    {
      key: "6",
      label: "Profits & Loses",
      children: <DailyRestrictionsTable_table />,
    },
  ]

  return (
    <div className={"page_ " + style.reportsPage}>
      <HeaderSubPagesBackS1
        title={t("Account Management")}
        linkBack="/point-of-sales"
        sub={modalKey === "1" ? <AddDailyRestrictions_modal /> : <AddNewAccount_modal />}
      />

      <Tabs defaultActiveKey="1" items={items} onChange={onChange} className="tabS1"></Tabs>
    </div>
  )
}
