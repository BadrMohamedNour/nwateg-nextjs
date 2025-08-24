import { Layout } from 'antd';
import style from './style/header.module.scss'
import UserDropdown from './sections/userDropdown'
import NotificationsDropdown from './sections/notificationsDropdown'
import Search from './sections/search';

function HeaderApp() {

  const { Header } = Layout;

  return (
    <>
      <Header className={style.headerPages}>
        <div className="container_">

          <div className="headerPages_">

            <Search />

            <div className="hNotifyAndUser">

              <NotificationsDropdown />
              <UserDropdown />

            </div>

          </div>
        </div>
      </Header>
    </>

  )
}

export default HeaderApp;