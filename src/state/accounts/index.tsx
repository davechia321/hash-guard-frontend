import { useMemo } from "react";
import { useGlobalContext } from "../../provider"
import { ethers } from "ethers";
import { KeyManager } from "../../utils/keyManager";

export const UseAccounts = () => {
    const [state, { dispatch }] = useGlobalContext();

    const loadAccounts = () => {
        try {
            let lockedAccountsData: string[] = JSON.parse(localStorage.getItem("accounts") || "[]");
            let accountsData: EncryptedAccount[] = lockedAccountsData.map(encryptedAccount => {
                return JSON.parse(KeyManager.decryptData(encryptedAccount, state.unlockPassword))
            })
            dispatch({
                type: "accounts",
                payload: accountsData
            })
            if (!state.selectedAddress && accountsData.length > 0) {
                selectAccount(accountsData[0].publicKey);
            }
            return true;
        } catch (error) {
            console.log("Load Accounts Error:", error);
            return false;
        }
    }

    const saveAccounts = (accountsData: EncryptedAccount[]) => {
        let lockedAccountsData: string[] = accountsData.map(account => {
            return KeyManager.encryptData(JSON.stringify(account), state.unlockPassword);
        })
        localStorage.setItem("accounts", JSON.stringify(lockedAccountsData));
        dispatch({
            type: "accounts",
            payload: accountsData
        })
    }

    const loadAccount = () => {
        try {
            let loadAddress: string = localStorage.getItem('selectedAddress') || '';
            dispatch({
                type: 'selectedAddress',
                payload: loadAddress
            })
        } catch (error) {
            return error;
        }
    }

    const selectAccount = (address: string) => {
        localStorage.setItem('selectedAddress', address);
        loadAccount();
    }

    const clearAccounts = () => {
        localStorage.removeItem("accounts");
    }

    const newAccountId = useMemo(() => {
        const internalAccountsData = state.accounts.filter((accountData: EncryptedAccount) => {
            return !accountData.isImported
        })
        return internalAccountsData.length;
    }, [state.accounts]);

    const addAccount = (name: string, privateKy: string, isImported?: boolean) => {
        const encryptedPrivateKey = KeyManager.encryptData(privateKy, state.privatePassword);
        const wallet = new ethers.Wallet(privateKy);
        const newAccount: EncryptedAccount = {
            name: name,
            isImported: isImported || false,
            publicKey: wallet.address,
            encryptedPrivateKey: encryptedPrivateKey,
            importedTokens: []
        }
        const updatedAccount = addDefaultToken(state.chains, [...state.accounts, newAccount]);
        saveAccounts(updatedAccount);
        selectAccount(wallet.address);
    }

    const addInternalAccount = (name: string) => {
        if (state.privatePassword === "" || !state.privatePassword) throw new Error("private keys are not unlocked");
        const encryptedMnemonic = state.walletData.encryptedMnemonic;
        const mnemonic = KeyManager.unlockMnemonic(encryptedMnemonic, state.privatePassword);
        const privateKeys = KeyManager.getPrivateKeys(mnemonic, newAccountId + 1);
        addAccount(name, privateKeys[newAccountId]);
    }

    const addAccountFromPrivateKey = (name: string, privateKey: string) => {
        const privateKeyRegex = /^[0-9a-fA-F]{64}$/;
        if (state.privatePassword === "" || !state.privatePassword) throw new Error("private keys are not unlocked");
        if (!privateKeyRegex.test(privateKey)) throw new Error("Private key is invalid");
        addAccount(name, privateKey, true);
    }

    const removeAccount = (accountName: string) => {
        let encryptedAccount = state.accounts.find((account: EncryptedAccount) => account.name === accountName);
        if (!encryptedAccount) throw new Error("Account not found");
        if (!encryptedAccount.isImported) throw new Error("only imported accounts can be removed");
        const newAccounts = state.accounts.filter((account: EncryptedAccount) => account.name !== accountName);
        saveAccounts(newAccounts);
    }

    const addDefaultToken = (chains: Chain[], accounts: EncryptedAccount[]) => {
        const updatedAccounts: EncryptedAccount[] = accounts.map((account: EncryptedAccount) => {
            chains.forEach((chain: Chain) => {
                const index = account.importedTokens.findIndex((token: TokenListForChain) => token.chainId === chain.chainId);
                if (index === -1) {
                    account.importedTokens.push({
                        chainId: chain.chainId,
                        tokenList: [{
                            img: chain.img,
                            address: '0x0000000000000000000000000000000000000000',
                            tokenBalance: 0,
                            tokenDecimal: 18,
                            tokenSymbol: chain.currencySymbol
                        }]
                    })
                }
            })
            return account;
        })

        return updatedAccounts;

        // dispatch({
        //     type: 'accounts',
        //     payload: updatedAccounts
        // })
    }

    return { loadAccounts, loadAccount, selectAccount, saveAccounts, clearAccounts, newAccountId, addDefaultToken, addInternalAccount, addAccountFromPrivateKey, removeAccount }
}