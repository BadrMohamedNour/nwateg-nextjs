import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Table } from "antd"
import useTranslation from "next-translate/useTranslation"

export const StoresList_section = () => {
  const [params, setParams] = useTableFilterHook()
  const [useScrollTo] = useScrollToHook()
  const { t, lang } = useTranslation("common")

  const columns = [
    {
      title: t("ID"),
      dataIndex: "id",
      key: "id",
      render: (name: string) => <div>{name}</div>,
    },
    {
      title: t("Address"),
      dataIndex: "address",
      key: "address",
      render: (email: string) => email,
    },
    {
      title: t("Status"),
      dataIndex: "status",
      key: "status",
      render: (mobile: number) => mobile,
    },
    {
      title: t("Action"),
      dataIndex: "action",
      key: "action",
      render: () => <div></div>,
    },
  ]

  return (
    <div className="sectionS1">
      <div className="head_">
        <h2>{t("Stores List")}</h2>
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
    </div>
  )
}
