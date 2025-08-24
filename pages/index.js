import Head from 'next/head'
import { IndexComponent } from '@components/index/indexComponent'
import useTranslation from 'next-translate/useTranslation'

export default function IndexPage() {
  const { t } = useTranslation('common')

  return (
    <div>
      <Head>
        <title>{t('Nwateg')}</title>
        <meta key='description' name='description' content='My new title' />
        <meta key='keywords' name='keywords' content='My, new, title' />
      </Head>

      <IndexComponent />
    </div>
  )
}
