import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

export const ProductsTable_table = () => {
  const { Option, OptGroup } = Select
  const [params, setParams] = useTableFilterHook()
  const [useScrollTo] = useScrollToHook()
  const { t, lang } = useTranslation("common")

  const columns = [
    {
      title: t("Product"),
      dataIndex: "product",
      key: "product",
      render: (name: string) => <div>{name}</div>,
    },
    {
      title: t("Quantity"),
      dataIndex: "Quantity",
      key: "Quantity",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Total"),
      dataIndex: "date",
      key: "date",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Act"),
      dataIndex: "action",
      key: "action",
      render: () => <div></div>,
    },
  ]

  return (
    <div className="tableSimpleS1 odd">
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
