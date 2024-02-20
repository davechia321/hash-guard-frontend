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
            if (!state.selectedAccount && accountsData.length > 0) {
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
            console.log(state.unloackPassword);
            return KeyManager.encryptData(JSON.stringify(account), state.unlockPassword);
        })
        let decrypedAccounts = lockedAccountsData.map(account => {
            return KeyManager.decryptData(account, state.unloackPassword);
        })
        console.log(decrypedAccounts);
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
        console.log(wallet.address, newAccount, "Add Account");
        selectAccount(wallet.address);
        saveAccounts([...state.accounts, newAccount]);
    }

    const addInternalAccount = (name: string) => {
        if (state.privatePassword === "" || !state.privatePassword) throw new Error("private keys are not unlocked");
        const encryptedMnemonic = state.walletData.encryptedMnemonic;
        const mnemonic = KeyManager.unlockMnemonic(encryptedMnemonic, state.privatePassword);
        const privateKeys = KeyManager.getPrivateKeys(mnemonic, newAccountId + 1);
        console.log("Here", name, privateKeys[newAccountId]);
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

    return { loadAccounts, loadAccount, selectAccount, saveAccounts, clearAccounts, newAccountId, addInternalAccount, addAccountFromPrivateKey, removeAccount }
}