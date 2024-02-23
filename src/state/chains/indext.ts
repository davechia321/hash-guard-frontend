import { ethers } from "ethers";
import { useGlobalContext } from "../../provider";
import { UseAccounts } from "../accounts";

const UseChains = () => {
    const [state, { dispatch }] = useGlobalContext();
    const { addDefaultToken } = UseAccounts();
    const loadChains = () => {
        let chainsData: Chain[] = JSON.parse(localStorage.getItem("chains") || "[]")
        dispatch({
            type: "chains",
            payload: chainsData
        })
    }

    const saveChains = (chainsDatas: Chain[]) => {
        const chains = JSON.parse(localStorage.getItem('chains') || "[]");
        const chainIds = chains.map((chain: Chain) => chain.chainId);
        const newArray = chainsDatas.filter((chain: Chain) => !chainIds.includes(chain.chainId));
        const updatedAccounts = addDefaultToken(chainsDatas, state.accounts);
        dispatch({
            type: 'accounts',
            payload: updatedAccounts
        })
        if (newArray.length > 0)
            localStorage.setItem("chains", JSON.stringify(chainsDatas));
    }

    const checkRpc = async (rpcUrl: string) => {
        try {
            const response = await fetch(rpcUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    jsonrpc: '2.0',
                    method: 'eth_chainId', // Replace with the appropriate method for your blockchain
                    params: [],
                    id: 1,
                }),
            });

            const data = await response.json();

            if (data.result) {
                return Number(ethers.utils.formatUnits(data.result, 0));
            } else {
                console.error('Failed to fetch chainId:', data.error);
                return false;
            }
        } catch (error) {
            console.error('Error fetching chainId:', error);
            return false;
        }
    }

    const addChain = (newChainData: Chain) => {
        saveChains([...state.chains, newChainData]);
        dispatch({
            type: "chains",
            payload: [...state.chains, newChainData]
        })
    }

    const loadSelectedChain = () => {
        const chainData: string = JSON.parse(localStorage.getItem('selectedChainId') || "");
        dispatch({
            type: 'selectedChainId',
            payload: chainData
        })
    }

    const selectChain = (chainId: string) => {
        localStorage.setItem('selectedChainId', chainId);
        loadSelectedChain();
    }

    const saveDefaultChain = (defaultChainId: string) => {
        localStorage.setItem('selectedChainId', defaultChainId);
        loadSelectedChain();
    }

    return {
        loadChains, saveChains, addChain, loadSelectedChain, saveDefaultChain, checkRpc, selectChain
    }
}

export { UseChains };