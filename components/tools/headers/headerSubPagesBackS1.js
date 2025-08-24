import Link from 'next/link'
import { FiArrowLeft } from 'react-icons/fi'
export function HeaderSubPagesBackS1({ title, sub, linkBack = '' }) {

    return (
        <div className="HeaderSubPagesBackS1">
            <Link href={linkBack}>
                <a>
                    <div className='title_'>
                        <FiArrowLeft />
                        <h1>{title}</h1>
                    </div>
                </a>
            </Link>

            {sub}
        </div>
    )
} 