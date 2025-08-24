import axios from "axios";
import useTranslation from "next-translate/useTranslation";
import { useEffect, useMemo } from "react";
import { useCookies } from "react-cookie";
import { useDispatch } from "react-redux";
// import { getInfo, setCheckUser } from "@store/slices/auth/authSlice";
// import { setFirstLoad } from "../store/slices/auth/authSlice";
import allUrl from "@settings/allUrl.json";

function SetApp({ children }) {

  const { t, lang } = useTranslation();
  const dispatch = useDispatch();
  const [cookies, setCookie, removeCookie] = useCookies(["BToken"]);


  useMemo(() => {

    axios.defaults.baseURL = allUrl.apiUrl;
    axios.defaults.headers.common["lang"] = lang;
    axios.defaults.headers.common["domain"] = cookies.BUserDomain;
    axios.defaults.headers.common["Authorization"] = "Bearer " + cookies.BToken;
  }, []);

  useEffect(() => {
    // dispatch(setCheckUser(true));
    // dispatch(setFirstLoad(true));

    // dispatch(getInfo()).unwrap()
    //   .then((res) => {
    //     dispatch(setCheckUser(true));
    //     dispatch(setFirstLoad(true));
    //   })
    //   .catch((error) => {
    //     if (
    //       error?.response?.status === 401 ||
    //       error?.response?.status === 400
    //     ) {
    //       // window.location.href = allUrl.UnAuthorizationRedirectUr;
    //       removeCookie("BToken");
    //       removeCookie("BUser");
    //       removeCookie("BUserDomain");
    //     }
    //   });
  }, []);

  return children;
}

export default SetApp;
