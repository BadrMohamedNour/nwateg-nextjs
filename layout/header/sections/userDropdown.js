import { Dropdown, Menu } from 'antd';
import { useCookies } from 'react-cookie';
import { FiChevronDown } from 'react-icons/fi'
import { IoLogOutOutline } from 'react-icons/io5'
import { BsGear } from "react-icons/bs"
import Image from 'next/image';
import useTranslation from 'next-translate/useTranslation';
import allUrl from '@settings/allUrl.json'


const UserDropdown = () => {

    const { t } = useTranslation('common')
    const [cookies, setCookie, removeCookie] = useCookies();

    const Logout = () => {
        removeCookie('BToken', { domain: allUrl.setCookieDomain })
        removeCookie('BUser', { domain: allUrl.setCookieDomain })
        removeCookie('BUserDomain', { domain: allUrl.setCookieDomain })

        window.location.href = "/"
    }

    const menu = (
        <Menu
            items={[
                {
                    label: <div onClick={Logout} className="flexAlign withIcon">
                        <BsGear />
                        {t('Settings')}
                    </div>,
                    key: '1',
                },
                {
                    label: <div onClick={Logout} className="flexAlign withIcon">
                        <IoLogOutOutline />
                        {t('Logout')}
                    </div>,
                    key: '2',
                },
            ]}
        />
    );


    return (
        <div className='userMenu'>
            <Dropdown overlay={menu} trigger={['click']} overlayClassName={'menuS1'}>
                <a onClick={(e) => e.preventDefault()} className="flexAlign">

                    <div className="userImg">
                        <Image
                            width="40"
                            height="40"
                            src={`/images/userImgNone.jpeg`} />
                    </div>

                    <span>OLG Financials</span>

                    <FiChevronDown />
                </a>
            </Dropdown>
        </div>
    )
};

export default UserDropdown;