import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { CalenderIcon } from "@components/tools/icons/calender"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { DatePicker, Form, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const PurchaseTable_table = () => {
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
      title: t("Supplier"),
      dataIndex: "supplier",
      key: "supplier",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Branch"),
      dataIndex: "branch",
      key: "branch",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Cost Center"),
      dataIndex: "cost_center",
      key: "cost_center",
      render: (email: string) => email,
    },
    {
      title: t("Date"),
      dataIndex: "date",
      key: "date",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Payment Account"),
      dataIndex: "payment_account",
      key: "payment_account",
      render: (phone: string) => phone,
    },
    {
      title: t("Total"),
      dataIndex: "total",
      key: "total",
      render: (phone: string) => phone,
    },
    {
      title: t("Paid"),
      dataIndex: "paid",
      key: "paid",
      render: (phone: string) => phone,
    },
    {
      title: t("Remaining"),
      dataIndex: "remaining",
      key: "remaining",
      render: (phone: string) => phone,
    },
    {
      title: t("Pic"),
      dataIndex: "pic",
      key: "pic",
      render: () => <div></div>,
    },
  ]

  return (
    <>
      <div className="tableFilterS2">
        <Form layout="vertical">
          <Form.Item label={t("Branch")}>
            <Select
              style={{
                width: 157,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("Main Center")}>
            <Select
              style={{
                width: 157,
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
                width: 157,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("Suppliers")}>
            <Select
              style={{
                width: 157,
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
