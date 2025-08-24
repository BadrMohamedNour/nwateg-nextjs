import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { ManagementsComponent } from '@components/management/index/managementsComponent'

export default function ManagementsPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Management")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <ManagementsComponent />
        </div>
    )
}
