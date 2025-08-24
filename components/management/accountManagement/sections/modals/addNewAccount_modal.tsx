import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { UploadFileS1 } from "@components/tools/upload/file/uploadFileS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { useState } from "react"
const { Option } = Select

export const AddNewAccount_modal = () => {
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
      <ButtonsS1 text={t("Add New")} onClick={showModal} loading={false} />
      <Modal
        title={
          <div className="">
            <h4>{t("Add New Account")}</h4>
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
          autoComplete="off"
        >
          <Row gutter={[14, 14]}>
            <Col md={8}>
              <InputS1>
                <Form.Item
                  label={t("Category")}
                  name="category"
                  rules={[
                    {
                      required: true,
                      message: t("Answer title"),
                    },
                  ]}
                >
                  <Select></Select>
                </Form.Item>
              </InputS1>
            </Col>
            <Col md={8}>
              <InputS1>
                <Form.Item
                  label={t("Main Account")}
                  name="main_account"
                  rules={[
                    {
                      required: true,
                      message: t("Answer title"),
                    },
                  ]}
                >
                  <Select></Select>
                </Form.Item>
              </InputS1>
            </Col>
            <Col md={8}>
              <InputS1>
                <Form.Item
                  label={t("Level No.")}
                  name="level_no"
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
                  label={t("Account No.")}
                  name="account_no"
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
            <Col md={8}>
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
            <Col md={8}>
              <InputS1>
                <Form.Item
                  label={t("Intial Balance")}
                  name="intial_balance"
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
            <Col md={16}>
              <ButtonsS2 text={t("save")} loading={false} onClick={null} />
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  )
}
