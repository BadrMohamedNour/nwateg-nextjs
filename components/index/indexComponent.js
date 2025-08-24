import { Col, Row } from "antd";
import dynamic from "next/dynamic";
import style from "./styles/index.module.scss";
import { HeadCards_section } from "./sections/headCards_section";
import { NewClients_section } from "./sections/tables/tableNewClients";
import { StoresList_section } from "./sections/tables/tableStoresList";

const Chart_section = dynamic(() => import("./sections/chart_section"), {
  ssr: false,
});

export function IndexComponent() {

  return (
    <div className={style.indexPage}>
      <div className="page_ bg_none">
        <Row gutter={[20, 20]}>
          <Col xs={24} xl={24}>
            <HeadCards_section />
            <Chart_section />
          </Col>
          <Col xs={24} xl={12}>
            <NewClients_section />
          </Col>
          <Col xs={24} xl={12}>
            <StoresList_section />
          </Col>
        </Row>
      </div>
    </div>
  );
}
