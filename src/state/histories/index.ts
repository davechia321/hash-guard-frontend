import { useMemo } from "react";
import { UseAccount } from "../account"
import { useGlobalContext } from "../../provider";

const UseHistories = () => {
    const [state, { dispatch }] = useGlobalContext();
    const { selectedAccount, selectedChain } = UseAccount();

    const historyOfSelectedAccountAndChain: TokenHistory[] = useMemo(() => {
        if (!selectedAccount) return [];
        if (!selectedChain) return [];
        const histories: AccountHistory[] = JSON.parse(localStorage.getItem('histories') || "[]");
        const accountHistories: AccountHistory | undefined = histories.find((history: AccountHistory) => {
            history.address === selectedAccount.publicKey
        });
        if (!accountHistories) return [];
        const chainHistory: ChainHistory | undefined = accountHistories.history.find((history: ChainHistory) => {
            history.chainId === selectedChain.chainId
        })
        if (!chainHistory) return [];
        return chainHistory.tokenHistories;
    }, [selectedAccount, selectedChain, state.histories]);

    const accountAndChainValidation = () => {
        try {
            if (!selectedAccount) throw new Error("selectedAccount is invalid!");
            if (!selectedChain) throw new Error("selectedChain is invalid!");
            return true;
        } catch (error) {
            return false
        }
    }

    const loadHistories = (tokenAddress: string) => {
        let historiesOfToken = historyOfSelectedAccountAndChain;
        if (tokenAddress !== '') {
            historiesOfToken = historiesOfToken.filter((history: TokenHistory) => {
                history.address === tokenAddress
            })
        }
        dispatch({
            type: 'histories',
            payload: historiesOfToken
        })
        return historiesOfToken;
    }

    const saveHistories = () => {

    }
    return { saveHistories }
}

export { UseHistories };