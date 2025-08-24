import style from "./style/sider.module.scss";
import { Layout, Menu, Button } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import useTranslation from "next-translate/useTranslation";
import Link from "next/link";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { AiOutlineMenu } from "react-icons/ai";
import { RiCloseFill } from "react-icons/ri";

export default function SiderLayout() {
  const size = useWindowSize();

  const { t } = useTranslation("common");
  //
  const [collapsed, setCollapsed] = useState(false);
  const [current, setCurrent] = useState("");
  const [openKeys, setOpenKeys] = useState([""]);

  const router = useRouter();
  const { asPath } = useRouter();

  const { Sider } = Layout;

  function useWindowSize() {
    // Initialize state with undefined width/height so server and client renders match
    // Learn more here: https://joshwcomeau.com/react/the-perils-of-rehydration/
    const [windowSize, setWindowSize] = useState({
      width: undefined,
      height: undefined,
    });
    useEffect(() => {
      // Handler to call on window resize
      function handleResize() {
        // Set window width/height to state
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }
      // Add event listener
      window.addEventListener("resize", handleResize);
      // Call handler right away so state gets updated with initial window size
      handleResize();
      // Remove event listener on cleanup
      return () => window.removeEventListener("resize", handleResize);
    }, []); // Empty array ensures that effect is only run on mount
    return windowSize;
  }

  function getItem(label, key, icon, children, type) {
    return {
      key,
      icon,
      children,
      label,
      type,
    };
  }

  const items = [
    getItem(t("Overview"), "/", <div className="icons MenuHomeIcon" />, null),
    getItem(t("Branches"), "/branches", <div className="icons MenuBranches" />),
    getItem(t("Managements"), "/managements", <div className="icons menuManagement" />),
    getItem(
      t("Point Of Sales"),
      "/point-of-sales",
      <div className="icons menuPointOfSales" />,
    ),
    getItem(
      t("Cost Centers"),
      "/cost-centers",
      <div className="icons menuCostCenters" />,
    ),
    getItem(
      t("Reports"),
      "/reports",
      <div className="icons menuReports" />
    ),
    getItem(t("Statistics"), "/statistics", <div className="icons menuStatistics" />),
    getItem(
      t("Technical Support"),
      "/technical-support",
      <div className="icons menuTechnicalSupport" />
    )
  ];


  useEffect(() => {

    let passNameSplit = router.pathname.split("/");
    let firstChild = "/" + passNameSplit[1];
    let secChild = firstChild + "/" + passNameSplit[2];

    // check if this page follow onther sub page
    passNameSplit?.length > 3
      ? setCurrent(secChild)
      : setCurrent(firstChild);

  }, [asPath, collapsed]);

  useEffect(() => {
    if (size.width <= 767) {
      setCollapsed(true);
    }
  }, [asPath]);

  const onClick = (e) => {
    if (e.key === "/") setOpenKeys([null]);
    router.push(e.key);
    setCurrent(e.key);

    if (size.width <= 767) {
      setCollapsed(true);
    }
  };

  const onOpenChange = (e) => {
    setOpenKeys(e);
  };

  useEffect(() => {
    if (size.width <= 991) {
      setCollapsed(true);
    } else if (size.width > 991) {
      setCollapsed(false);
    }
  }, [size.width]);

  return (
    <>
      <div className={style.antLayoutSiderPage}>
        <div
          className={`Hmenu ${!collapsed ? " open" : " close"}`}
          onClick={() => setCollapsed(!collapsed)}
        >
          {size.width < 767 ? (
            collapsed ? (
              <AiOutlineMenu />
            ) : (
              <RiCloseFill />
            )
          ) : (
            <FaRegArrowAltCircleRight />
          )}
        </div>

        <Sider className={`antLayoutSider`} collapsed={collapsed}>
          <Link href={"/"}>
            <a>
              <div className={"logo"}>
                {!collapsed ? (
                  <Image
                    src="/images/logo.svg"
                    width={178}
                    height={54}
                    alt="logo"
                  />
                ) : (
                  <Image
                    src="/images/logo2.svg"
                    width={60}
                    height={70}
                    alt="logo"
                  />
                )}
              </div>
            </a>
          </Link>
          <Menu
            style={{ minWidth: 0, flex: "auto" }}
            selectedKeys={[current]}
            onClick={onClick}
            mode="inline"
            onOpenChange={onOpenChange}
            items={items}
            multiple={true}
            openKeys={openKeys}
            className={"scrollS1"}
          />
        </Sider>
      </div>
    </>
  );
}
