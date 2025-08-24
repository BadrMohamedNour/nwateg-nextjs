import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import ButtonsS2 from "@components/tools/buttons/buttonsS2"
import InputS1 from "@components/tools/inputs/inputS1"
import { UploadFileS1 } from "@components/tools/upload/file/uploadFileS1"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import Image from "next/image"
import { useState } from "react"
import { Creditor_form } from "../forms/Creditor_form"
import { Debtor_form } from "../forms/Debtor_form"
const { Option } = Select

export const AddDailyRestrictions_modal = () => {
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
          <div>
            <h4>{t("Add Daily Restrictions")}</h4>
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
          <Debtor_form id={1} />
          <Creditor_form id={1} />
          <Form.Item>
            <ButtonsS2 text={t("save")} loading={false} onClick={null} />
          </Form.Item>
        </Form>
        <div>
          <Row gutter={[22, 22]}>
            <Col md={12}></Col>
            <Col md={12}>
              <UploadFileS1 onClick={handleCancel} label={t("Entry photo")} showSBtn={false} />
            </Col>
          </Row>
        </div>
      </Modal>
    </div>
  )
}
