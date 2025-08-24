
import useTranslation from "next-translate/useTranslation";
import { Upload } from 'antd';
import React, { useState } from 'react';
import style from "./uploadFileS1.module.scss";
import Image from "next/image";
import allUrl from "@settings/allUrl.json"
import { useCookies } from "react-cookie";
import ButtonsS2 from "@components/tools/buttons/buttonsS2";

export const UploadFileS1 = ({ onClick, label, showSBtn }) => {
    const [cookies, setCookie] = useCookies(['BToken']);
    const [file, setFile] = useState();
    const { t } = useTranslation("common");

    const props = {
        name: 'file',
        action: allUrl.apiUrl + '/files',
        headers: {
            'Authorization': 'Bearer ' + cookies.BToken,
            'Accept': 'application/json',
            'domain': cookies.BUserDomain

        },
        onChange(info) {
            if (info.file.status !== 'uploading') {
            }
            if (info.file.status === 'done') {
                message.success(`${info.file.name} file uploaded successfully`);
            } else if (info.file.status === 'error') {
                message.error(`${info.file.name} file upload failed.`);
            }
            setFile(info.file)
        },
    };

    return (
        <>
            <div className={style.label}>
                {label}
            </div>
            <div className={style.uploadFileS1}>
                <Upload {...props}>
                    <div className="btn">
                        {t("Choose file")}
                        <span><Image src="/icons/uploadIcon.svg" width="20" height="20" /></span>
                    </div>
                </Upload>
            </div>
            {showSBtn && <ButtonsS2 text={t("save")} loading={false} onClick={onClick} />}
        </>
    );
};
