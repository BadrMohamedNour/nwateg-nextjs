import { Tabs } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { BanksTable_table } from "./sections/tables/tableBanks"
import { BoxTable_table } from "./sections/tables/tableBox"
import { CustomersTable_table } from "./sections/tables/tableCustomers"
import { ExpensesTable_table } from "./sections/tables/tableExpenses"
import { PurchaseTable_table } from "./sections/tables/tablePurchase"
import { SalaryTable_table } from "./sections/tables/tableSalaries"
import { SalesTable_table } from "./sections/tables/tableSales"
import { SubCentersTable_table } from "./sections/tables/tableSubCenters"
import { SuppliersTable_table } from "./sections/tables/tableSuppliers"
import style from "./styles/reportsComponent.module.scss"

export const ReportsComponent = () => {
  const { t, lang } = useTranslation("common")

  const onChange = (key: string) => {
    console.log(key)
  }
  const items = [
    {
      key: "1",
      label: (
        <div className="tab">
          <div className="Img purchase">
            <Image src="/icons/reports/purchasesIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Purchases")}</h4>
        </div>
      ),
      children: <PurchaseTable_table />,
    },
    {
      key: "2",
      label: (
        <div className="tab">
          <div className="Img customers">
            <Image src="/icons/reports/customersIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Customers")}</h4>
        </div>
      ),
      children: <CustomersTable_table />,
    },
    {
      key: "3",
      label: (
        <div className="tab">
          <div className="Img banks">
            <Image src="/icons/reports/banksIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Banks")}</h4>
        </div>
      ),
      children: <BanksTable_table />,
    },
    {
      key: "4",
      label: (
        <div className="tab">
          <div className="Img expenses">
            <Image src="/icons/reports/expensesIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Expenses")}</h4>
        </div>
      ),
      children: <ExpensesTable_table />,
    },
    {
      key: "5",
      label: (
        <div className="tab">
          <div className="Img box">
            <Image src="/icons/reports/boxIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Box")}</h4>
        </div>
      ),
      children: <BoxTable_table />,
    },
    {
      key: "6",
      label: (
        <div className="tab">
          <div className="Img salaries">
            <Image src="/icons/reports/salariesIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Salaries")}</h4>
        </div>
      ),
      children: <SalaryTable_table />,
    },
    {
      key: "7",
      label: (
        <div className="tab">
          <div className="Img sales">
            <Image src="/icons/reports/salesIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Sales")}</h4>
        </div>
      ),
      children: <SalesTable_table />,
    },
    {
      key: "8",
      label: (
        <div className="tab">
          <div className="Img suppliers">
            <Image src="/icons/reports/suppliersIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Suppliers")}</h4>
        </div>
      ),
      children: <SuppliersTable_table />,
    },
    {
      key: "9",
      label: (
        <div className="tab">
          <div className="Img subCenters">
            <Image src="/icons/reports/subCentersIcon.svg" width="29" height="29" />
          </div>
          <h4>{t("Sub Centers")}</h4>
        </div>
      ),
      children: <SubCentersTable_table />,
    },
  ]

  return (
    <div className={"page_ " + style.reportsPage}>
      <div className="head_">
        <h2>{t("Reports")}</h2>
      </div>
      <Tabs centered defaultActiveKey="1" items={items} onChange={onChange}></Tabs>
    </div>
  )
}
