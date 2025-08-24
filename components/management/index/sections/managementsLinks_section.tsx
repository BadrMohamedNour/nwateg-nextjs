import { Col, Row } from "antd"
import Image from "next/image"
import Link from "next/link"

export const ManagementsLinks_section = () => {
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/account-management">
              <a className="accountMg">
                <Image src="/icons/management/accountMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Account Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="dataMg">
                <Image src="/icons/management/dataMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Data Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="crMg">
                <Image src="/icons/management/crMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>CR Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="hrMg">
                <Image src="/icons/management/hrMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>HR Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="manufactringMg">
                <Image src="/icons/management/manufactringMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Manufactring Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="projectsMg">
                <Image src="/icons/management/projectsMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Projects Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="purchaseMg">
                <Image src="/icons/management/purchaseMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Purchase Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="salesMg">
                <Image src="/icons/management/salesMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Sales Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="servicesMg">
                <Image src="/icons/management/servicesMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Services Management</h4>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="cardBtn">
            <Link href="/managements/accountManagement">
              <a className="storesMg">
                <Image src="/icons/management/storesMg.svg" width="65" height="65" />
              </a>
            </Link>
            <h4>Stores Management</h4>
          </div>
        </Col>
      </Row>
    </div>
  )
}
