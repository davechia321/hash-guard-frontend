import { ethers } from "ethers";
import { useGlobalContext } from "../../provider";
// import { UseAccounts } from "../accounts";

export const UseAccount = () => {
    const [state, { dispatch }] = useGlobalContext();
    // const { loadAccount } = UseAccounts();
    const getSelectedBalance = async () => {
        if (state.selectedChain.rpcUrl !== '' && state.selectedAccount.publicKey !== '') {
            const balance = await getBalance(state.selectedAccount.publicKey);
            if (balance !== state.selectedAccount.balance) {
                dispatch({
                    type: 'selectedAccount',
                    payload: { ...state.selectedAccount, balance }
                })
            }
        }

        // let accountsData = state.accounts;
        // await accountsData.forEach(async (account: EncryptedAccount) => {
        //     const balance = await provider.getBalance(state.selectedAccount.publicKey);
        //     console.log(state.selectedAccount.publicKey, balance);
        //     account.balance = Number(ethers.utils.formatEther(balance));
        // })

    }

    const addTokenList = (newTokenData: Token) => {
        // const account: EncryptedAccount = state.selectedAccount;
        // account.importedTokens = [...account.importedTokens, newTokenData];

        // localStorage.setItem('selectedAccount', JSON.stringify(account));
        // loadAccount();
    }

    const getBalance = async (address: string) => {
        const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
        const balanceOf = await provider.getBalance(address);
        const balance = Number(ethers.utils.formatEther(balanceOf));
        return balance;
    }

    const getTokensBalance = async () => {

    }

    return { getSelectedBalance, getTokensBalance, getBalance, addTokenList }

}