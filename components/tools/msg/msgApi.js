import useTranslation from "next-translate/useTranslation"
import style from './styles/msgApi.module.scss'
export default function MsgApi({ apiErrors, msg }) {
    const { t } = useTranslation('common')


    return (
        <div className={style.msg}>{
            msg === true && (apiErrors?.message && apiErrors?.message != '') ?
                <div className="ApiError" >
                    {t(apiErrors?.message)}
                </div>
                :

                !apiErrors?.errors && (apiErrors?.message && apiErrors?.message != '') &&
                <div className="ApiError">
                    {t(apiErrors?.message)}
                </div>
        } </div>
    )
} 