import { Input } from "antd";
import { IoIosSearch } from 'react-icons/io'
export default function InputSearch({ placeholder }) {

    return <div className="inputSearch_">
        <Input placeholder={placeholder} prefix={<IoIosSearch />} />
    </div>
} 