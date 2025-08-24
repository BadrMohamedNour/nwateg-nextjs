import useTranslation from "next-translate/useTranslation"
import Link from "next/link"
import { OrdersTable_table } from "./sections/tables/tableOrders"
import style from "./styles/pointOfSale.module.scss"
export const PointOfSaleComponent = () => {
  const { t, lang } = useTranslation("common")

  return (
    <div className={"page_ " + style.PointOfSalePage}>
      <div className="head_">
        <h2>{t("Point Of Sales")}</h2>
        <div className="linkBtnS1">
          <Link href="/point-of-sales/new-order">
            <a>{t("Create New Order")}</a>
          </Link>
        </div>
      </div>
      <OrdersTable_table />
    </div>
  )
}
