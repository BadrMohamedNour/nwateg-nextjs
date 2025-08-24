import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

export const OrdersTable_table = () => {
  const { Option, OptGroup } = Select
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
      title: t("Client"),
      dataIndex: "client",
      key: "client",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Date"),
      dataIndex: "date",
      key: "date",
      render: (name_en: number) => name_en,
    },
    {
      title: t("Total Including Tax"),
      dataIndex: "tax",
      key: "tax",
      render: (email: string) => email,
    },
    {
      title: t("Paid"),
      dataIndex: "paid",
      key: "paid",
      render: (responsible: string) => responsible,
    },
    {
      title: t("Act"),
      dataIndex: "action",
      key: "action",
      render: () => <div></div>,
    },
  ]

  return (
    <>
      <div className="flexBetween tableFilterActions">
        <div className="tableFilterS1">
          <div className="item">
            <Select
              style={{
                width: 210,
                margin: 0,
              }}
              allowClear
              placeholder={t("sort by") + ":"}
              onChange={(value) => setParams("orderBytype", value)}
              defaultValue={params?.orderBytype}
            >
              <OptGroup label={t("sort by") + ":"}>
                <Option value="all">
                  <span>{t("sort by")} :</span> {t("All orders")}
                </Option>
              </OptGroup>
            </Select>
          </div>
        </div>
        <div className="tableActions flexAlign">
          <div>Copy</div>
          <div>CVC</div>
          <div>Excel</div>
          <div>Print</div>
        </div>
      </div>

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
    </>
  )
}
