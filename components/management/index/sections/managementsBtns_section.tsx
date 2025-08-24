import { Col, Row } from "antd"
import Image from "next/image"

export const ManagementsBtns_section = () => {
  return (
    <div className="ManagementsBtns_section">
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <button>
              <Image src="/icons/management/addIcon.svg" width="37" height="37" />
            </button>
            <h4>New Invoice</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <button>
              <Image src="/icons/management/addIcon.svg" width="37" height="37" />
            </button>
            <h4>New Customer</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <button>
              <Image src="/icons/management/customersIcon.svg" width="37" height="37" />
            </button>
            <h4>Customers List</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <button>
              <Image src="/icons/management/invoceIcon.svg" width="37" height="37" />
            </button>
            <h4>Invoice List</h4>
          </div>
        </Col>
      </Row>
    </div>
  )
}
