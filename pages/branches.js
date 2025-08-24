import Head from 'next/head'
import useTranslation from 'next-translate/useTranslation'
import { BranchesComponent } from '@components/branches/branchesComponent'

export default function BranchesPage() {
    const { t } = useTranslation('common')

    return (
        <div>
            <Head>
                <title>{t('Nwateg') - t("Branches")}</title>
                <meta key='description' name='description' content='My new title' />
                <meta key='keywords' name='keywords' content='My, new, title' />
            </Head>

            <BranchesComponent />
        </div>
    )
}
