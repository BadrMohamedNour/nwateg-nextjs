import useTranslation from "next-translate/useTranslation"
import { AddCostCenter_modal } from "./sections/modal/AddCostCenter_modal"
import { AddSubCostCenter_modal } from "./sections/modal/AddSubCostCenter_modal"
import { CostCentersTable_table } from "./sections/tables/tableCostCenters"
import style from "./styles/CostCentersComponent.module.scss"

export const CostCentersComponent = () => {
  const { t } = useTranslation("common")

  return (
    <div className={"page_ " + style.CostCentersPage}>
      <div className="head_">
        <h2>{t("Cost Centers")}</h2>

        <div className="flexAlign headBtns">
          <AddCostCenter_modal />
          <AddSubCostCenter_modal />
        </div>
      </div>
      <CostCentersTable_table />
    </div>
  )
}
