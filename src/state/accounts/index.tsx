import { useMemo, useState } from "react";
import { useGlobalContext } from "../../provider"
import { ethers } from "ethers";
import { KeyManager } from "../../utils/keyManager";

export const UseAccounts = () => {
    const [state, { dispatch }] = useGlobalContext();

    const loadAccounts = () => {
        let accountsData: EncryptedAccount[] = JSON.parse(localStorage.getItem("accounts") || "[]")
        dispatch({
            type: "accounts",
            payload: accountsData
        })
    }

    const saveAccounts = (accountsData: EncryptedAccount[]) => {
        localStorage.setItem("accounts", JSON.stringify(accountsData))
        dispatch({
            type: "accounts",
            payload: accountsData
        })
    }

    const clearAccounts = () => {
        localStorage.removeItem("accounts")
    }

    const newAccountId = useMemo(() => {
        const internalAccountsData = state.accountsData.filter((accountData: EncryptedAccount) => {
            return !accountData.isImported
        })
        return internalAccountsData.length;
    }, [state.accountsData]);

    const addAccount = (name: string, privateKy: string) => {
        const encryptedPrivateKey = KeyManager.decryptData(privateKy, state.privatePassword);
        const newAccount: EncryptedAccount = {
            name: name,
            isImported: false,
            publicKey: ethers.utils.computeAddress(encryptedPrivateKey),
            encryptedPrivateKey: encryptedPrivateKey
        }
        saveAccounts([...state.accounts, newAccount]);
    }

    const addInternalAccount = (name: string) => {
        if (state.privatePassword == "") return;
        const encryptedMnemonic = state.walletData.encryptedMnemonic;
        const mnemonic = KeyManager.unlockMnemonic(encryptedMnemonic, state.privatePassword);
        const privateKeys = KeyManager.getPrivateKeys(mnemonic, newAccountId + 1);
        addAccount(name, privateKeys[newAccountId])
    }

    const addAccountFromPrivateKey = (name: string, privateKey: string) => {
        if (!ethers.utils.isHexString(privateKey, 32)) throw new Error("Private key is invalid");
        addAccount(name, privateKey);
    }

    const removeAccount = (accountName: string) => {
        let encryptedAccount = state.accounts.find((account: EncryptedAccount) => account.name === accountName);
        if (!encryptedAccount) throw new Error("Account not found");
        if (!encryptedAccount.isImported) throw new Error("only imported accounts can be removed");
        const newAccounts = state.accounts.filter((account: EncryptedAccount) => account.name !== accountName);
        saveAccounts(newAccounts);
    }

    return { loadAccounts, saveAccounts, clearAccounts, newAccountId, addInternalAccount, addAccountFromPrivateKey, removeAccount }
}