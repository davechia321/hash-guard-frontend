import { useEffect, useMemo } from "react";
import { useGlobalContext } from "../../provider"
import { ethers } from "ethers";
import { KeyManager } from "../../utils/keyManager";
import { UseAccount } from "../account";
import constructWithOptions from "styled-components/dist/constructors/constructWithOptions";

export const UseAccounts = () => {
    const { getBalance } = UseAccount();
    const [state, { dispatch }] = useGlobalContext();

    const loadAccounts = () => {
        try {
            let lockedAccountsData: string[] = JSON.parse(localStorage.getItem("accounts") || "[]")
            let accountsData: EncryptedAccount[] = lockedAccountsData.map(encryptedAccount => {
                return JSON.parse(KeyManager.decryptData(encryptedAccount, state.unlockPassword))
            })
            dispatch({
                type: "accounts",
                payload: accountsData
            })
            if (!state.selectedAccount) {
                selectAccount(accountsData[0]);
            }
        } catch (error) {
            return error;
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
            let loadAccountData: EncryptedAccount = JSON.parse(localStorage.getItem('selectedAccount') || "{}");
            dispatch({
                type: 'selectedAccount',
                payload: loadAccountData
            })
        } catch (error) {
            return error;
        }
    }

    const selectAccount = (accountData: EncryptedAccount) => {
        localStorage.setItem('selectedAccount', JSON.stringify(accountData));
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
            balance: {},
            importedTokens: {}
        }
        selectAccount(newAccount);
        saveAccounts([...state.accounts, newAccount]);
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

    const updateAccounts = async (accounts: EncryptedAccount[]) => {
        return Promise.all(accounts.map(async (account: EncryptedAccount) => {
            const balance = await getBalance(account.publicKey);
            if (balance !== state.selectedAccount.balance[state.selectedChain.networkName]) {
                return { ...account, balance };
            }
            return account;
        }))
    }

    const getBalances = async () => {
        let accounts = state.accounts;
        const updatedAccounts = await updateAccounts(accounts);

        dispatch({
            type: 'accounts',
            payload: updatedAccounts
        })
    }

    const removeAccount = (accountName: string) => {
        let encryptedAccount = state.accounts.find((account: EncryptedAccount) => account.name === accountName);
        if (!encryptedAccount) throw new Error("Account not found");
        if (!encryptedAccount.isImported) throw new Error("only imported accounts can be removed");
        const newAccounts = state.accounts.filter((account: EncryptedAccount) => account.name !== accountName);
        saveAccounts(newAccounts);
    }

    return { loadAccounts, loadAccount, selectAccount, saveAccounts, clearAccounts, newAccountId, addInternalAccount, addAccountFromPrivateKey, getBalances, removeAccount }
}