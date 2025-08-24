import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { PointOfSaleComponent } from '@components/pointOfSale/pointOfSaleComponent'

export default function PointOfSalesPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Point of sales")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <PointOfSaleComponent />
        </div>
    )
}
