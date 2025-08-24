import ButtonsSearch from "@components/tools/buttons/buttonsSearch"
import { useScrollToHook } from "@components/tools/hooks/custom_hooks"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { NoDataS1 } from "@components/tools/noData/noDataS1/noDataS1"
import { Form, Input, Select, Table } from "antd"
import useTranslation from "next-translate/useTranslation"

const { Option } = Select

export const SuppliersTable_table = () => {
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
      render: (responsible: string) => responsible,
    },
    {
      title: t("Eng Name"),
      dataIndex: "name_en",
      key: "name_en",
      render: (name_ar: string) => name_ar,
    },
    {
      title: t("Branch"),
      dataIndex: "branch",
      key: "branch",
      render: (name_en: number) => name_en,
    },

    {
      title: t("Credit limit"),
      dataIndex: "credit_limit",
      key: "credit_limit",
      render: (email: string) => email,
    },
    {
      title: t("Phone"),
      dataIndex: "phone",
      key: "phone",
      render: (email: string) => email,
    },
    {
      title: t("Mob"),
      dataIndex: "mob",
      key: "mob",
      render: (email: string) => email,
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
      render: (email: string) => email,
    },
    {
      title: t("Responsible Mob"),
      dataIndex: "responsible_mob",
      key: "responsible_mob",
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

          <Form.Item label={t("Name / Phone / Mobile / E-mail / Name of the official / Phone of the official")}>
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
