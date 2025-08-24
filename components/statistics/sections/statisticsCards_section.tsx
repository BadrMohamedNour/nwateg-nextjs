import { Col, Row } from "antd"
import { FiArrowUp } from "react-icons/fi"

export const StatisticsCards_section = () => {
  return (
    <div className="StatisticsCards_section">
      <Row gutter={[22, 22]}>
        <Col xs={24} sm={12}>
          <div className="card sales">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Sales value</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card purchases">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Purchases</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card num">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Users number</div>
            </div>
            <div className="statistic">
              <div className="total">20</div>
              <div className="status up">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card sales">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Paid sales</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card purchases">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Paid purchases</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card num">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Number of clients</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status up">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">Debt: 12050</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card sales">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Remaining sales</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card purchases">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Remaining purchases</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">This Month</div>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="card num">
            <div className="label">
              <div className="labelColor"></div>
              <div className="title">Number of suppliers</div>
            </div>
            <div className="statistic">
              <div className="total">$ 14,546</div>
              <div className="status up">
                <div className="statArrow">
                  <FiArrowUp />
                </div>
                <div className="statText">Debt: 12050</div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}
