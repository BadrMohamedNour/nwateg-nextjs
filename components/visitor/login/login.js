// import style from './styles/login.module.scss'
import { Col, Modal, Row } from 'antd';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import useTranslation from "next-translate/useTranslation"

import FormLogin from './sections/formLogin'
import { setIsModalVisibleLogin } from '../../../store/slices/auth/loginSlice';
import { useEffect } from 'react';
const Login = () => {

    const { isModalVisibleLoging } = useSelector(({ login }) => login)
    const { t, lang } = useTranslation('common')

    const dispatch = useDispatch()
    const showModal = () => {
        dispatch(setIsModalVisibleLogin(true))
    };
 

    useEffect(() => {
        dispatch(setIsModalVisibleLogin(true))
    }, [dispatch])

    return (
        <>
            <div >
                <Modal
                    title={false}
                    footer={false}
                    className='modalLogin'
                    visible={true}
                 >

                    <div className='modalS1_content'>
                        <Row>
                            <Col xs={24} md={10}>
                                <div className='modalS1_form'>
                                    <div className='modalS1_header'>
                                        <h2>{t('Login')}</h2>
                                        <p>{t('Please Login To Continue Your Work In Your Store.')}</p>
                                    </div>

                                    <FormLogin />
                                </div>
                            </Col>

                            <Col xs={24} md={14}>
                                <div className='modalS1_Des'>
                                    {
                                        lang === "ar" ?
                                            <Image alt="login" src="/images/login/slide1.png" width={'333'} height={'333'} />
                                            :
                                            <Image alt="login" src="/images/login/slide1en.png" width={'333'} height={'333'} />
                                    }

                                </div>
                            </Col>
                        </Row>
                    </div>
                </Modal>
            </div>
        </>
    );
};

export default Login;