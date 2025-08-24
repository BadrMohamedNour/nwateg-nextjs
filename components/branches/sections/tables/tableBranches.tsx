import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Table } from "antd"
import useTranslation from "next-translate/useTranslation"

export const BrancehesTable_table = () => {
  const [params, setParams] = useTableFilterHook()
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
      title: t("Ara Name"),
      dataIndex: "name_ar",
      key: "name_ar",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Eng Name"),
      dataIndex: "name_en",
      key: "name_en",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Email"),
      dataIndex: "email",
      key: "email",
      render: (email: string) => email,
    },
    {
      title: t("Responsible"),
      dataIndex: "responsible",
      key: "responsible",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Phone"),
      dataIndex: "phone",
      key: "phone",
      render: (phone: string) => phone,
    },
    {
      title: t("Tax No."),
      dataIndex: "tax_no",
      key: "tax_no",
      render: (phone: string) => phone,
    },
    {
      title: t("Act"),
      dataIndex: "action",
      key: "action",
      render: () => <div></div>,
    },
  ]

  return (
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
  )
}
