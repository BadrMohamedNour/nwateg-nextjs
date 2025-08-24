import Head from 'next/head'
import { ConfigProvider } from 'antd'
import { Layout } from 'antd'
import SiderLayout from './sider/sider'
import HeaderApp from './header/header'
import { useSelector } from 'react-redux'
import LoadingScreen from './loadingScreen/loadingScreen'
import useTranslation from 'next-translate/useTranslation'
function LayoutApp({ children }) {
  const { t, lang } = useTranslation('common')
  const { Content } = Layout
  // const { firstLoad } = useSelector(({ auth }) => auth)
  return (
    <>
      <Head>
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
      </Head>

      <main>
        <ConfigProvider direction={lang === 'ar' ? 'rtl' : 'ltr'}>
          <Layout>
            <SiderLayout />
            <Layout>
              <HeaderApp />
              <Content>
                <div className='container_'>{children}</div>
              </Content>
            </Layout>
          </Layout>
        </ConfigProvider>

        {/* {!firstLoad && <LoadingScreen />} */}
      </main>
    </>
  )
}

export default LayoutApp
