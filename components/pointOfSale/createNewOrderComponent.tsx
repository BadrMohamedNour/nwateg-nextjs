import { HeaderSubPagesBackS1 } from "@components/tools/headers/headerSubPagesBackS1"
import useTranslation from "next-translate/useTranslation"
import Link from "next/link"
import { FiArrowLeft } from "react-icons/fi"
import { OrderTotal_form } from "./sections/forms/orderTotal_form"
import { ChooseProducts_modal } from "./sections/modals/chooseProducts_modal"
import { ProductsTable_table } from "./sections/tables/tableProducts"
import style from "./styles/createNewOrderComponent.module.scss"

export const CreateNewOrderComponent = () => {
  const { t } = useTranslation("common")

  return (
    <div className={"page_ padless " + style.CreateNewOrderComponentPage}>
      <HeaderSubPagesBackS1 title={t("Create New Order")} linkBack="/point-of-sales" sub={<ChooseProducts_modal />} />
      <ProductsTable_table />
      <OrderTotal_form />
    </div>
  )
}
