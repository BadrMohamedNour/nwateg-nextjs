import InputS1 from "@components/tools/inputs/inputS1"
import { Col, Form, Input, Row } from "antd"
import useTranslation from "next-translate/useTranslation"

export const Creditor_form = ({ id }) => {
  const { t } = useTranslation("common")

  return (
    <div>
      {" "}
      <Row gutter={[14, 14]}>
        <Col md={8}>
          <InputS1>
            <Form.Item
              label={t("Creditor")}
              name={`creditor${id}`}
              rules={[
                {
                  required: true,
                  message: t("Answer title"),
                },
              ]}
            >
              <Input />
            </Form.Item>
          </InputS1>
        </Col>
        <Col md={8}>
          <InputS1>
            <Form.Item
              label={t("Account Name")}
              name="account_name"
              rules={[
                {
                  required: true,
                  message: t("Answer title"),
                },
              ]}
            >
              <Input />
            </Form.Item>
          </InputS1>
        </Col>
        <Col md={8}>
          <InputS1>
            <Form.Item
              label={t("Cost Center")}
              name="cost_center"
              rules={[
                {
                  required: true,
                  message: t("Answer title"),
                },
              ]}
            >
              <Input />
            </Form.Item>
          </InputS1>
        </Col>
        <Col xs={12}>
          <InputS1>
            <Form.Item
              label={t("Statement")}
              name="statement"
              rules={[
                {
                  required: true,
                  message: t("Answer title"),
                },
              ]}
            >
              <Input />
            </Form.Item>
          </InputS1>
        </Col>
      </Row>
    </div>
  )
}
