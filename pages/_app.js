import "../styles/antd.less";

import "@components/visitor/login/styles/login.scss";
import "@styles/tables.scss";
import "@styles/inputs.scss";
import "@styles/filters.scss";
import "@styles/headers.scss";
import "@styles/sections.scss";
import "@styles/globals.scss";

import LayoutApp from "../layout/layout";
import { wrapper } from "../store/store";
import SetApp from "../settings/setApp";
import { CookiesProvider } from "react-cookie";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <CookiesProvider>
        <SetApp>
          <LayoutApp>
            <Component {...pageProps} />
          </LayoutApp>
        </SetApp>
      </CookiesProvider>
    </>
  );
}

// export default MyApp
export default wrapper.withRedux(MyApp);
