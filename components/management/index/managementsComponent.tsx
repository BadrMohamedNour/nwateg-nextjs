import { ManagementsBtns_section } from "./sections/managementsBtns_section"
import { ManagementsLinks_section } from "./sections/managementsLinks_section"
import style from "./styles/managementsComponent.module.scss"

export const ManagementsComponent = () => {
  return (
    <div className={style.managementsCoomponent}>
      <div className="sectionS2">
        <ManagementsBtns_section />
        <ManagementsLinks_section />
      </div>
    </div>
  )
}
