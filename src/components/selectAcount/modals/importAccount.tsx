import { useEffect } from "react"

interface ImportAccountProps {
    setPrevModal: any

}

export const ImportAccount = ({ setPrevModal }: ImportAccountProps) => {

    useEffect(() => {
        setPrevModal('addAccount');
    }, [setPrevModal])
    return (
        <></>
    )
}