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

    const loadSelectedChain = () => {
        const chainData: Chain = JSON.parse(localStorage.getItem('selectedChain') || "{}");
        dispatch({
            type: 'selectedChain',
            payload: chainData
        })
    }

    const saveDefaultChain = (newChainData: Chain) => {
        localStorage.setItem('selectedChain', JSON.stringify(newChainData));
        loadSelectedChain();
    }

    return {
        loadChains, saveChains, addChain, loadSelectedChain, saveDefaultChain
    }
}

export { UseChains };