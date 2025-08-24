import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { useState } from "react"

const { Option } = Select
const { TextArea } = Input

export const AddOrder_modal = () => {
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
  const handleChange = (value) => {}

  return (
    <div>
      <div onClick={showModal} className="textBtn">
        {t("Add Order")}
      </div>
      <Modal
        title={
          <div className="">
            <h4>{t("Payment")}</h4>
            <div className="flexAlign">
              <div className="flex">
                <Image src="/icons/informationIcon.svg" width="16" height="16" />
              </div>
              <small>{t("Remaining Balance : 0.00$")}</small>
            </div>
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
            <Col md={16}>
              <Row gutter={[14, 14]}>
                <Col md={12}>
                  <InputS1>
                    <Form.Item
                      label={t("Amount")}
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
                      label={t("Payment Method")}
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
                <Col md={24}>
                  <InputS1>
                    <Form.Item
                      label={t("Payment Notes")}
                      name="tax"
                      rules={[
                        {
                          required: true,
                          message: t("Answer title"),
                        },
                      ]}
                    >
                      <TextArea className="notes" />
                    </Form.Item>
                  </InputS1>
                </Col>
                <Col md={12}>
                  <InputS1>
                    <Form.Item
                      label={t("Selling Notes")}
                      name="email"
                      rules={[
                        {
                          required: true,
                          message: t("Answer title"),
                        },
                      ]}
                    >
                      <TextArea className="notes" />
                    </Form.Item>
                  </InputS1>
                </Col>
                <Col md={12}>
                  <InputS1>
                    <Form.Item
                      label={t("Employee Notes")}
                      name="address"
                      rules={[
                        {
                          required: true,
                          message: t("Answer title"),
                        },
                      ]}
                    >
                      <TextArea className="notes" />
                    </Form.Item>
                  </InputS1>
                </Col>
              </Row>
            </Col>
            <Col md={8}>
              <ul className="summary">
                <li className="flexBetween">
                  <div className="title">Items</div>
                  <div className="num">8</div>
                </li>
                <li className="flexBetween">
                  <div className="title">Total</div>
                  <div className="num">566$</div>
                </li>
                <li className="flexBetween">
                  <div className="title">Paid</div>
                  <div className="num">566$</div>
                </li>
                <li className="flexBetween">
                  <div className="title">Remaining</div>
                  <div className="num">0.00$</div>
                </li>
                <li className="flexBetween">
                  <div className="title">Balance</div>
                  <div className="num">0.00$</div>
                </li>
              </ul>
            </Col>
            <Col xs={24}>
              <Form.Item>
                <div className="paymentBtn">
                  <ButtonsS2 text={t("Finish Payment")} loading={false} />
                </div>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  )
}
