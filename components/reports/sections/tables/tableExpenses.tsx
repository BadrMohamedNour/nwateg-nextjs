import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Form, Input, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const ExpensesTable_table = () => {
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
      title: t("Branch"),
      dataIndex: "branch",
      key: "branch",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Expense account"),
      dataIndex: "expense_account",
      key: "expense_account",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Monthly Amount"),
      dataIndex: "monthly_amount",
      key: "monthly_amount",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Actual Average"),
      dataIndex: "actual_average",
      key: "actual_average",
      render: (email: string) => email,
    },
    {
      title: t("Creditor"),
      dataIndex: "creditor",
      key: "creditor",
      render: (phone: string) => phone,
    },
    {
      title: t("Debtor"),
      dataIndex: "debtor",
      key: "debtor",
      render: (phone: string) => phone,
    },
    {
      title: t("Remaining"),
      dataIndex: "remaining",
      key: "remaining",
      render: (phone: string) => phone,
    },
  ]

  return (
    <>
      <div className="tableFilterS2">
        <Form layout="vertical">
          <Form.Item label={t("Branch")}>
            <Select
              style={{
                width: 475,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("Expense account")}>
            <Input
              style={{
                width: 475,
                margin: 0,
              }}
            />
          </Form.Item>

          <ButtonsSearch loading={false} onClick="" />
        </Form>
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
      <div className="tableActions flexAlign">
        <div>Copy</div>
        <div>CVC</div>
        <div>Excel</div>
        <div>Print</div>
      </div>
    </>
  )
}
