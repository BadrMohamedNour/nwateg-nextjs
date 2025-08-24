import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { CostCentersComponent } from '@components/CostCenters/CostCentersComponent'

export default function CostCentersPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Cost Centers")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <CostCentersComponent />
        </div>
    )
}
