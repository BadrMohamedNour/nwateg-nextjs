import { Col, Row, Skeleton } from 'antd'
import useTranslation from 'next-translate/useTranslation'

export function HeadCards_section() {


    const { t, lang } = useTranslation('common')

    return (
        <div className='cardHeads'>
            <Row gutter={[20, 20]}>

                <Col xs={24} sm={12} xl={6} >
                    <div className='cardHead '>

                        <div className='flexBetween head'>
                            <h4>{t('Total Branch Count')}</h4>
                            <span className='cardTBranches'></span>
                        </div>

                        <strong className='num'>125</strong>

                    </div>

                </Col>

                <Col xs={24} sm={12} xl={6} >
                    <div className='cardHead '>

                        <div className='flexBetween head'>
                            <h4>{t('Total Sales Count')}</h4>
                            <span className='cardTSales'></span>
                        </div>

                        <strong className='num'>36275.0</strong>

                    </div>

                </Col>
                <Col xs={24} sm={12} xl={6} >
                    <div className='cardHead '>

                        <div className='flexBetween head'>
                            <h4>{t('Total Clients Count')}</h4>
                            <span className='cardIView'></span>
                        </div>

                        <strong className='num'>13,984</strong>


                    </div>

                </Col>
                <Col xs={24} sm={12} xl={6} >
                    <div className='cardHead '>

                        <div className='flexBetween head'>
                            <h4>{t('Total Providers Count')}</h4>
                            <span className='cardIPrice'></span>
                        </div>

                        <strong className='num'>12,050</strong>


                    </div>

                </Col>

            </Row>
        </div>
    )
}
