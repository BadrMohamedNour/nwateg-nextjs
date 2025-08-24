import ButtonsS1 from "@components/tools/buttons/buttonsS1"
import { useTableFilterHook } from "@components/tools/hooks/useTableFilter_hook"
import { Col, Form, Input, Modal, Row, Select } from "antd"
import useTranslation from "next-translate/useTranslation"
import { useState } from "react"
import { IoIosSearch } from "react-icons/io"
const { Option } = Select

export const ChooseProducts_modal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [params, setParams] = useTableFilterHook()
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
      <ButtonsS1 text={t("Choose Products")} loading={false} onClick={showModal} />
      <Modal
        title={
          <div>
            <h4>{t("Choose Products")}</h4>
          </div>
        }
        footer={<ButtonsS1 text={t("Apply")} loading={false} onClick={handleOk} />}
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
          className="chooseProductForm"
        >
          <Row gutter={[14, 14]}>
            <Col xs={24} md={18}>
              <Form.Item
                name="name_ar"
                rules={[
                  {
                    required: true,
                    message: t("Answer title"),
                  },
                ]}
              >
                <Input placeholder={t("Search By Product Name")} suffix={<IoIosSearch />} className="inputSearch" />
              </Form.Item>
            </Col>
            <Col xs={24} md={6}>
              <Select
                style={{
                  width: 210,
                  margin: 0,
                }}
                allowClear
                placeholder={t("sort by") + " : " + "All Categories"}
                onChange={(value) => setParams("orderBytype", value)}
                defaultValue={params?.orderBytype}
                className="selectFilter"
              >
                <Option value="all">
                  <span>{t("sort by")} :</span> {t("All Categories")}
                </Option>
              </Select>
            </Col>
          </Row>
        </Form>

        <div className="products">
          <Row gutter={[12, 12]}>
            <Col xs={12} md={3}>
              <div className="product">
                <div className="productImg"></div>
                <div className="productInfo">
                  <div className="title">Aporocactus</div>
                  <div className="price">33333</div>
                </div>
              </div>
            </Col>
            <Col xs={12} md={3}>
              <div className="product">
                <div className="productImg"></div>
                <div className="productInfo">
                  <div className="title">Aporocactus</div>
                  <div className="price">33333</div>
                </div>
              </div>
            </Col>
            <Col xs={12} md={3}>
              <div className="product">
                <div className="productImg"></div>
                <div className="productInfo">
                  <div className="title">Aporocactus</div>
                  <div className="price">33333</div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Modal>
    </div>
  )
}
