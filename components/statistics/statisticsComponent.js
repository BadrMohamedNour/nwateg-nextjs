import useTranslation from "next-translate/useTranslation"
import dynamic from "next/dynamic"
import { StatisticsCards_section } from "./sections/statisticsCards_section"
import { StatisticsTables_section } from "./sections/statisticsTables_section"
import style from "./styles/statisticsComponent.module.scss"

const Chart_section = dynamic(() => import("./sections/chart_section"), {
  ssr: false,
});

export const StatisticsComponent = () => {
  const { t } = useTranslation("common")

  return (
    <div className={"page_ " + style.statisticsPage}>
      <div className="head_">
        <h2>{t("Statistics")}</h2>
      </div>
      <StatisticsCards_section />
      <Chart_section />
      <StatisticsTables_section />
    </div>
  )
}
