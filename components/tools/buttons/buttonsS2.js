import { Button } from 'antd'
import style from './buttons.module.scss'
export default function ButtonsS2({
    text,
    loading,
    onClick
}) {
    return (
        <div className={style.ButtonsS2}>
            <Button
                htmlType="submit"
                loading={loading}
                onClick={onClick}
            >
                {text}
            </Button>
        </div>
    )
}
