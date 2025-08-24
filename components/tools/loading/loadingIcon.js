import { Space, Spin } from 'antd'
export function LoadingIcon() {

    return (
        <div className="loadingIcon">
            <Space size="middle">
                <Spin size="large" />
            </Space>
        </div>
    )
} 