import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { CreateNewOrderComponent } from '@components/pointOfSale/createNewOrderComponent'

export default function NewOrderPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Create new order")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <CreateNewOrderComponent />
        </div>
    )
}
