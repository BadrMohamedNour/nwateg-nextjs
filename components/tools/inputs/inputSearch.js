import { Input } from "antd";
import { IoIosSearch } from 'react-icons/io'
export default function InputSearch({ placeholder, onChange, defaultValue }) {

    return <div className="inputSearch_">
        <Input defaultValue={defaultValue} placeholder={placeholder} onChange={onChange} prefix={<IoIosSearch />} />
    </div>
} 