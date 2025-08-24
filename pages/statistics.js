import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { StatisticsComponent } from '@components/statistics/statisticsComponent'

export default function StatisticsPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Statistics")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <StatisticsComponent />
        </div>
    )
}
