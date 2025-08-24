import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { CalenderIcon } from "@components/tools/icons/calender"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { DatePicker, Form, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const SalaryTable_table = () => {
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
      title: t("Employee Name"),
      dataIndex: "employee_name",
      key: "employee_name",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Job"),
      dataIndex: "job",
      key: "job",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Salary"),
      dataIndex: "salary",
      key: "salary",
      render: (email: string) => email,
    },
  ]

  return (
    <>
      <div className="tableFilterS2">
        <Form layout="vertical">
          <Form.Item label={t("Branch")}>
            <Select
              style={{
                width: 320,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
          </Form.Item>

          <Form.Item label={t("Month / Year")}>
            <DatePicker
              placeholder=""
              style={{
                width: 230,
                margin: 0,
              }}
              suffixIcon={<CalenderIcon />}
              picker="month"
            />
          </Form.Item>

          <Form.Item label={t("Work Group")}>
            <Select
              style={{
                width: 390,
                margin: 0,
              }}
              allowClear
              placeholder={t("All")}
            >
              <Option value="all">{t("All orders")}</Option>
            </Select>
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
