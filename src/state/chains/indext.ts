import { useGlobalContext } from "../../provider";

const UseChains = ()=>{
    const [state, { dispatch }] = useGlobalContext();

    const loadChains = () => {
        let accountsData: EncryptedAccount[] = JSON.parse(localStorage.getItem("accounts") || "[]")
        dispatch({
            type: "accounts",
            payload: accountsData
        })
    }

    const saveChains = (accountsData: EncryptedAccount[]) => {
        localStorage.setItem("chains", JSON.stringify(accountsData))
    }
}