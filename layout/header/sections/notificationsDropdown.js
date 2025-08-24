import { Dropdown, Menu } from 'antd';
import useTranslation from 'next-translate/useTranslation';
import Image from 'next/image';

const notificationsDropdown = () => {
    const { t } = useTranslation("common")

    const menu = (
        <Menu
            items={[
                {
                    label: <div className="flexAlign withIcon">
                        {t("No notifications")}
                    </div>,
                    key: '2',
                },
            ]}
        />
    );


    return (
        <div className='userNotif'>
            <Dropdown overlay={menu} trigger={['click']} overlayClassName={'menuS1'}>
                <a onClick={(e) => e.preventDefault()}>
                    <div className="notif"><Image src="/icons/notificationIcon.svg" width="24" height="24" /></div>
                </a>
            </Dropdown>
        </div>
    )
};

export default notificationsDropdown;