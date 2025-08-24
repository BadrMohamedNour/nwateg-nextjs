import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { useState } from "react"
const { Option } = Select

export const AddCostCenter_modal = () => {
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

  const onFinish = (values) => {}
  const onFinishFailed = (errorInfo) => {}

  return (
    <div>
      <ButtonsS1 text={t("Add Cost Center")} onClick={showModal} loading={false} />
      <Modal
        title={
          <div>
            <h4>{t("Add Cost Center")}</h4>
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
            <Col md={12}>
              <InputS1>
                <Form.Item
                  label={t("Ara Name")}
                  name="name_ar"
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
                  label={t("Eng Name")}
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
          </Row>

          <Form.Item>
            <ButtonsS2 text={t("save")} loading={false} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
