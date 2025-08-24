import useTranslation from "next-translate/useTranslation"
import { FiDatabase } from "react-icons/fi"
import style from './styles/noDataS1.module.scss'
export function NoDataS1({ loading }) {
    const { t } = useTranslation('common')


    return (
        <div className={style.noDataS1}>
            {
                !loading && <>
                    <div className="icon">
                        <FiDatabase />
                    </div>
                    <div className="title">
                        {t('nodataS1')}
                    </div>
                </>
            }


        </div>
    )
} 