import { useMemo, useState } from "react";
import { useGlobalContext } from "../../provider"
import { ethers } from "ethers";
import { KeyManager } from "../../utils/keyManager";

const UseAccounts = () => {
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
        saveAccounts([...state.accountsData, newAccount]);
        dispatch({
            type: "accounts",
            payload: [...state.accountsData, newAccount]
        })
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
    return useMemo(() => [state.accountsData, { loadAccounts, newAccountId, addInternalAccount, addAccountFromPrivateKey }], [state])
}