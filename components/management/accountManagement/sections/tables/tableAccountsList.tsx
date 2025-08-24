import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const AccountsListTable_table = () => {
  const [useScrollTo] = useScrollToHook()
  const { t } = useTranslation("common")

  const columns = [
    {
      title: t("ID"),
      dataIndex: "id",
      key: "id",
      render: (name: string) => <div>{name}</div>,
    },
    {
      title: t("Category"),
      dataIndex: "category",
      key: "category",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Main Account"),
      dataIndex: "main_account",
      key: "main_account",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Account No."),
      dataIndex: "account_no",
      key: "account_no",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Level No."),
      dataIndex: "level_no",
      key: "level_no",
      render: (email: string) => email,
    },
    {
      title: t("Eng Name"),
      dataIndex: "name_en",
      key: "name_en",
      render: (phone: string) => phone,
    },
    {
      title: t("Intial Balance"),
      dataIndex: "intial_balance",
      key: "intial_balance",
      render: (phone: string) => phone,
    },
    {
      title: t("Act"),
      dataIndex: "Act",
      key: "Act",
      render: () => <div></div>,
    },
  ]

  return (
    <>
      <div className="tableFilterS1">
        <div className="item">
          <Select
            style={{
              width: 210,
              margin: 0,
            }}
            allowClear
            placeholder={t("Sort by") + " : " + "All Accounts"}
          >
            <Option value="all">{t("All Accounts")}</Option>
          </Select>
        </div>

        <div className="tableActions flexAlign">
          <div>Copy</div>
          <div>CVC</div>
          <div>Excel</div>
          <div>Print</div>
        </div>
      </div>
      <div className="tableSimpleS1">
        <Table
          columns={columns}
          dataSource={[]}
          loading={false}
          rowKey={(record) => record.id}
          locale={{ emptyText: <NoDataS1 loading={false} /> }}
          pagination={{
            hideOnSinglePage: true,
            position: ["bottomCenter"],
            showSizeChanger: false,
            pageSize: 15,
            current: 1,
            total: 1,
            onChange: () => {
              useScrollTo(100)
            },
          }}
        />
      </div>
    </>
  )
}
