import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import { useState } from "react"

const { Option } = Select
const { TextArea } = Input

export const AddSubCostCenter_modal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { t } = useTranslation("common")

  const showModal = () => {
    setIsModalOpen(true)
  }

  const handleOk = () => {
    setIsModalOpen(false)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
  }

  const handleChange = (value) => {}

  const onFinish = (values) => {}

  const onFinishFailed = (errorInfo) => {}

  return (
    <div>
      <ButtonsS1 text={t("Add Sub Cost Center")} onClick={showModal} loading={false} />
      <Modal
        title={
          <div>
            <h4>{t("Add Sub Cost Center")}</h4>
          </div>
        }
        footer={null}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        className="modalS1"
      >
        <Form
          name="basic"
          layout="vertical"
          requiredMark="optional"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Row gutter={[14, 14]}>
            <Col xs={24}>
              <InputS1>
                <Form.Item
                  label={t("Main Center")}
                  name="mainCenter"
                  rules={[
                    {
                      required: true,
                      message: t("View in store"),
                    },
                  ]}
                >
                  <Select onChange={handleChange}>
                    <Option value="1">1</Option>
                    <Option value="2">2</Option>
                  </Select>
                </Form.Item>
              </InputS1>
            </Col>
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Sub Cost Center Name")}
                  name="sub_cost_center_name"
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
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("English Name")}
                  name="name_en"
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
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Creditor")}
                  name="creditor"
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
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Debtor")}
                  name="creditor"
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
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Ara Description")}
                  name="description_ar"
                  rules={[
                    {
                      required: true,
                      message: t("Answer details"),
                    },
                  ]}
                >
                  <TextArea />
                </Form.Item>
              </InputS1>
            </Col>
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Eng Description")}
                  name="description_en"
                  rules={[
                    {
                      required: true,
                      message: t("Answer details"),
                    },
                  ]}
                >
                  <TextArea />
                </Form.Item>
              </InputS1>
            </Col>
          </Row>

          <Form.Item>
            <ButtonsS2 text={t("save")} loading={false} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
