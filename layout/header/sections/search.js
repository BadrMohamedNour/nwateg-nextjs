import style from '../style/header.module.scss'
import { Input } from 'antd';
import { IoSearchOutline } from 'react-icons/io5'
import Link from 'next/link';
import useTranslation from 'next-translate/useTranslation';


export default function Search() {
  const { t } = useTranslation('common')

  function getSearch_(value) {
    if (Object.keys(value).length > 1)
      getSearch(value)
  }


  return (
    <>
      {
        <div className={(false && style.search_show) + ' Hsearch flexAlign'} >

          <Input size="large" onChange={(e) => getSearch_(e.target.value)} placeholder={t('Search')} bordered={false} className={style.search_input} suffix={<IoSearchOutline />} />


          <div className={style.SearchData} >
            {
              false &&
              searchData?.map((res, i) =>
                <ul>
                  <li onClick={setShowSearch}><Link href={`/categories/${res.category.slug}/${res.slug}`}><a>{res.title}</a></Link></li>
                </ul>)

            }
          </div>

        </div>
      }

    </>
  );
}; 