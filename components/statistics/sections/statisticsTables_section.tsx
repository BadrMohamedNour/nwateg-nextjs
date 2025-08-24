import useTranslation from "next-translate/useTranslation"
import TableSimpleS2 from "../../tools/tables/tableSimpleS2"

export const StatisticsTables_section = () => {
  const { t } = useTranslation("common")

  const salesColumns = [
    {
      title: t("Year"),
      dataIndex: "year",
      key: "year",
      render: (name: string) => <div>{name}</div>,
      width: "25%",
    },
    {
      title: t("Sales"),
      dataIndex: "sales",
      key: "sales",
      render: (name_ar: string) => name_ar,
      width: "25%",
    },
    {
      title: t("Cash"),
      dataIndex: "cash",
      key: "cash",
      render: (name_en: number) => name_en,
      width: "25%",
    },
    {
      title: t("Remaining"),
      dataIndex: "remaining",
      key: "remaining",
      render: (email: string) => email,
      width: "25%",
    },
  ]

  const purchasesColumns = [
    {
      title: t("Year"),
      dataIndex: "year",
      key: "year",
      render: (name: string) => <div>{name}</div>,
      width: "25%",
    },
    {
      title: t("Revenues"),
      dataIndex: "revenues",
      key: "revenues",
      render: (name_ar: string) => name_ar,
      width: "25%",
    },
    {
      title: t("Expenses"),
      dataIndex: "expenses",
      key: "expenses",
      render: (name_en: number) => name_en,
      width: "25%",
    },
    {
      title: t("Profit"),
      dataIndex: "profit",
      key: "profit",
      render: (email: string) => email,
      width: "25%",
    },
  ]

  const storageColumns = [
    {
      title: t("Treasury account"),
      dataIndex: "account",
      key: "account",
      render: (name: string) => <div>{name}</div>,
      width: "33.33%",
    },
    {
      title: t("Depit"),
      dataIndex: "depit",
      key: "depit",
      render: (name_ar: string) => name_ar,
      width: "33.33%",
    },
    {
      title: t("Credit"),
      dataIndex: "credit",
      key: "credit",
      render: (name_en: number) => name_en,
      width: "33.33%",
    },
  ]

  const accountsColumns = [
    {
      title: t("Banks account"),
      dataIndex: "bank_account",
      key: "bank_account",
      render: (name: string) => <div>{name}</div>,
      width: "33.33%",
    },
    {
      title: t("Depit"),
      dataIndex: "depit",
      key: "depit",
      render: (name_ar: string) => name_ar,
      width: "33.33%",
    },
    {
      title: t("Credit"),
      dataIndex: "credit",
      key: "credit",
      render: (name_en: number) => name_en,
      width: "33.33%",
    },
  ]

  const covenantColumns = [
    {
      title: t("Covenant Account"),
      dataIndex: "covenant_account",
      key: "bank_account",
      render: (name: string) => <div>{name}</div>,
      width: "33.33%",
    },
    {
      title: t("Depit"),
      dataIndex: "depit",
      key: "depit",
      render: (name_ar: string) => name_ar,
      width: "33.33%",
    },
    {
      title: t("Credit"),
      dataIndex: "credit",
      key: "credit",
      render: (name_en: number) => name_en,
      width: "33.33%",
    },
  ]

  return (
    <>
      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Sales stats")}</h2>
        </div>
        <TableSimpleS2 columns={salesColumns} />
      </div>

      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Purchases stats")}</h2>
        </div>
        <TableSimpleS2 columns={salesColumns} />
      </div>

      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Purchases stats")}</h2>
        </div>
        <TableSimpleS2 columns={purchasesColumns} />
      </div>

      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Storage report")}</h2>
        </div>
        <TableSimpleS2 columns={storageColumns} />
      </div>

      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Account statement")}</h2>
        </div>
        <TableSimpleS2 columns={accountsColumns} />
      </div>

      <div className="sectionS3">
        <div className="head_">
          <h2>{t("Covenant report")}</h2>
        </div>
        <TableSimpleS2 columns={covenantColumns} />
      </div>
    </>
  )
}
