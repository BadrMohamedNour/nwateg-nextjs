import { Button } from 'antd'
import style from './buttons.module.scss'
export default function ButtonsS1({
  text,
  loading,
  onClick
}) {
  return (
    <div className={style.ButtonsS1}>
      <Button
        loading={loading}
        onClick={onClick}
      >
        {text}
      </Button>
    </div>
  )
}
