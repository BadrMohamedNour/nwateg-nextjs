import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { CalenderIcon } from "@components/tools/icons/calender"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { DatePicker, Form, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const DailyRestrictionsTable_table = () => {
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
      title: t("Details"),
      dataIndex: "details",
      key: "details",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Date"),
      dataIndex: "date",
      key: "date",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Invoice No."),
      dataIndex: "invoice_no",
      key: "invoice_no",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Type"),
      dataIndex: "type",
      key: "type",
      render: (email: string) => email,
    },
    {
      title: t("Auto Entry"),
      dataIndex: "auto_entry",
      key: "auto_entry",
      render: (phone: string) => phone,
    },
    {
      title: t("Act"),
      dataIndex: "debtor",
      key: "debtor",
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
            placeholder={t("Sort by") + " : " + "Latest restrictions"}
          >
            <Option value="all">{t("Latest restrictions")}</Option>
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
