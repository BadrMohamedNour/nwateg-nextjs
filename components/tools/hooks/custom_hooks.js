export const useScrollToHook = () => {


    const useScrollTo = (position) => {
        window.scrollTo({
            top: position,
            behavior: 'smooth',
        })

    }
    return [useScrollTo]
}