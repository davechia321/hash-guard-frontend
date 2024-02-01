import { useGlobalContext } from "../../provider";

const UseChains = () => {
    const [state, { dispatch }] = useGlobalContext();

    const loadChains = () => {
        let chainsData: Chain[] = JSON.parse(localStorage.getItem("chains") || "[]")
        dispatch({
            type: "chains",
            payload: chainsData
        })
    }

    const saveChains = (chainsDatas: Chain[]) => {
        localStorage.setItem("chains", JSON.stringify(chainsDatas))
    }

    const addChain = (newChainData: Chain) => {
        saveChains([state.chains, newChainData]);
        dispatch({
            type: "chains",
            payload: [state.chains, newChainData]
        })
    }

    return {
        loadChains, saveChains, addChain
    }
}

export { UseChains };