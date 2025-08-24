import useTranslation from "next-translate/useTranslation"
import { AddBranch_modal } from "./sections/modals/addBranch_modal"
import { BrancehesTable_table } from "./sections/tables/tableBranches"

export const BranchesComponent = () => {
  const { t, lang } = useTranslation("common")

  return (
    <div className="page_">
      <div className="head_">
        <h2>{t("Branches")}</h2>

        <AddBranch_modal />
      </div>
      <BrancehesTable_table />
    </div>
  )
}
