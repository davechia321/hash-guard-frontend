import { useMemo } from "react";
// import { UseAccount } from "../account"
import { useGlobalContext } from "../../provider";

const UseHistories = () => {
    const [state, { dispatch }] = useGlobalContext();
    // const { selectedAccount, selectedChain } = UseAccount();

    // const historyOfSelectedAccountAndChain: TokenHistory[] = useMemo(() => {
    //     if (!selectedAccount || !selectedChain) return [];
    //     const histories: AccountHistory[] = JSON.parse(localStorage.getItem('histories') || "[]");
    //     const accountHistories: AccountHistory | undefined = histories.find((history: AccountHistory) => {
    //         return history.address === selectedAccount.publicKey; // Add return statement
    //     });
    //     if (!accountHistories) return [];
    //     const chainHistory: ChainHistory | undefined = accountHistories.history.find((history: ChainHistory) => {
    //         return history.chainId === selectedChain.chainId; // Add return statement
    //     });
    //     if (!chainHistory) return [];
    //     return chainHistory.tokenHistories;
    // }, [selectedAccount, selectedChain, state.histories]);

    // const loadHistories = (tokenAddress: string) => {
    //     let historiesOfToken = historyOfSelectedAccountAndChain;
    //     if (tokenAddress !== '') {
    //         historiesOfToken = historiesOfToken.filter((history: TokenHistory) => {
    //             return history.address === tokenAddress; // Add return statement
    //         });
    //     }
    //     dispatch({
    //         type: 'histories',
    //         payload: historiesOfToken
    //     });
    //     return historiesOfToken;
    // }

    const saveHistories = () => {

    }
    return { saveHistories }
}

export { UseHistories };