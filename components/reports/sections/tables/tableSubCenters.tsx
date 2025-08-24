import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { CalenderIcon } from "@components/tools/icons/calender"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { DatePicker, Form, Input, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const SubCentersTable_table = () => {
  const [params, setParams] = useTableFilterHook()
  const [useScrollTo] = useScrollToHook()
  const { t } = useTranslation("common")

  const columns = [
    {
      title: t("Bond No"),
      dataIndex: "bond_no",
      key: "bond_no",
      render: (name: string) => <div>{name}</div>,
    },
    {
      title: t("Date"),
      dataIndex: "date",
      key: "date",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Account No."),
      dataIndex: "account_no",
      key: "account_no",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Account Name"),
      dataIndex: "account_name",
      key: "account_name",
      render: (name_en: number) => name_en,
    },

    {
      title: t("Description"),
      dataIndex: "description",
      key: "description",
      render: (email: string) => email,
    },
    {
      title: t("Type"),
      dataIndex: "type",
      key: "type",
      render: (email: string) => email,
    },
    {
      title: t("Debtor"),
      dataIndex: "debtor",
      key: "debtor",
      render: (phone: string) => phone,
    },
    {
      title: t("Creditor"),
      dataIndex: "creditor",
      key: "creditor",
      render: (phone: string) => phone,
    },
    {
      title: t("Net"),
      dataIndex: "net",
      key: "net",
      render: (phone: string) => phone,
    },
  ]

  return (
    <>
      <div className="tableFilterS2">
        <Form layout="vertical">
          <Form.Item label={t("Account/Customer/Supplier")}>
            <Input style={{ width: 205 }} />
          </Form.Item>

          <Form.Item label={t("Main Center")}>
            <Select
              style={{
                width: 205,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("Sub Center")}>
            <Select
              style={{
                width: 205,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("From Date")}>
            <DatePicker
              placeholder=""
              style={{
                width: 157,
                margin: 0,
              }}
              suffixIcon={<CalenderIcon />}
            />
          </Form.Item>

          <Form.Item label="To Date">
            <DatePicker
              placeholder=""
              style={{
                width: 157,
                margin: 0,
              }}
              suffixIcon={<CalenderIcon />}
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
            onChange: (e) => {
              setParams("page", e)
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
