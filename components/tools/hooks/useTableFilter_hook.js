import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

export const useTableFilterHook = (initValue) => {
    const [params, setParamsState] = useState(initValue)
    const router = useRouter();

    useMemo(() => {
        setParamsState({ ...router.query, ...params })
    }, [])

    useEffect(() => {
        router.replace({ query: { ...params } }, undefined, { scroll: false });
    }, [params])

    const setParams = (index, value) => {
        if (value) {
            index !== 'page' && delete params['page']
            setParamsState({ ...params, [index]: value })

        } else {
            delete params[index];
            setParamsState({ ...params })
        }
    }

    return [params, setParams]
}