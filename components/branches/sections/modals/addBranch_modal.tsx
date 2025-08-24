import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { UploadFileS1 } from "@components/tools/upload/file/uploadFileS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { useState } from "react"
const { Option } = Select

export const AddBranch_modal = () => {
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
      <ButtonsS1 text={t("Add Branch")} onClick={showModal} loading={false} />
      <Modal
        title={
          <div className="">
            <h4>{t("Add branch")}</h4>
            <div className="flexAlign des">
              <div className="flex">
                <Image src="/icons/informationIcon.svg" width="16" height="16" layout="fixed" />
              </div>
              <small>
                {t(
                  "After registering the new branch, you must adjust the account settings, acceptance settings, and alerts settings, and you must upload the header and footer images for the publications"
                )}
              </small>
            </div>
          </div>
        }
        footer={null}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        className="modalS2"
      >
        <Form
          name="basic"
          layout="vertical"
          requiredMark="optional"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Row gutter={[14, 14]}>
            <Col xs={24} md={8}>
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
            <Col xs={24} md={8}>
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Tax")}
                  name="tax"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Email")}
                  name="email"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Address")}
                  name="address"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Responsible")}
                  name="responsible"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Phone No.")}
                  name="phone"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Sales invoice numbering prefix")}
                  name="sales_invoice"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Sales returns invoice numbering prefix")}
                  name="sales_returns"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Purchase invoice numbering prefix")}
                  name="purchase_invoice"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Purchase return invoice numbering prefix")}
                  name="Purchase_return"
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
            <Col xs={24} md={8}>
              <InputS1>
                <Form.Item
                  label={t("Utility bill numbering prefix")}
                  name="Uuility_bill"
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
            <ButtonsS2 text={t("save")} loading={false} onClick={null} />
          </Form.Item>
        </Form>
        <div>
          <Row gutter={[22, 22]}>
            <Col xs={24} md={12}>
              <UploadFileS1 showSBtn onClick={handleCancel} label={t("Header Image")} />
            </Col>
            <Col xs={24} md={12}>
              <UploadFileS1 showSBtn onClick={handleCancel} label={t("Footer Image")} />
            </Col>
          </Row>
        </div>
      </Modal>
    </div>
  )
}
