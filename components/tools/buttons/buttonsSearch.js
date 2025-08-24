import { Button } from 'antd'
import Image from 'next/image'
import style from './buttons.module.scss'
export default function ButtonsSearch({
  loading,
  onClick,
}) {
  return (
    <div className={style.ButtonsSearch}>
      <Button
        loading={loading}
        onClick={onClick}
      >
        <Image src="/icons/searchIcon.svg" width="16" height="16" />
      </Button>
    </div>
  )
}
