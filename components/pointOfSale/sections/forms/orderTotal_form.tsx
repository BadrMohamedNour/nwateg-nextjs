import InputS1 from "@components/tools/inputs/inputS1"
import { Col, Form, Input, Row } from "antd"
import useTranslation from "next-translate/useTranslation"
import Link from "next/link"
import { AddOrder_modal } from "../modals/addOrder_modal"

export const OrderTotal_form = () => {
  const { t } = useTranslation("common")

  return (
    <div className="OrderTotal_form">
      <Form layout="vertical" requiredMark="optional">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={6}>
            <div className="summary">
              <div className="itemCounts">
                <div className="title">{t("Items")}</div>
                <div className="num">8</div>
              </div>
              <div className="subTotal">
                <div className="title">{t("Sub Total")}</div>
                <div className="num">566 $</div>
              </div>
            </div>
          </Col>
          <Col xs={24} md={6}>
            <InputS1>
              <Form.Item
                label={t("Discount")}
                name="discount"
                rules={[
                  {
                    required: true,
                    message: t("Discount"),
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </InputS1>
          </Col>
          <Col xs={24} md={6}>
            <InputS1>
              <Form.Item
                label={t("Tax")}
                name="tax"
                rules={[
                  {
                    required: true,
                    message: t("Tax"),
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </InputS1>
          </Col>
          <Col xs={24} md={6}>
            <InputS1>
              <Form.Item
                label={t("Delivery")}
                name="delivery"
                rules={[
                  {
                    required: true,
                    message: t("Delivery"),
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </InputS1>
          </Col>
        </Row>
        <div className="total flexEnd">
          <div>
            <div className="text">Total</div>
            <div className="num">566 $</div>
          </div>
        </div>
        <div className="btns flexEnd">
          <Link href={"/point-of-sales"}>
            <a className="linkBtnS2">Cancel Order</a>
          </Link>

          <AddOrder_modal />
        </div>
      </Form>
    </div>
  )
}
