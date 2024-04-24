import { ethers } from "ethers";
import { useGlobalContext } from "../../provider";


import ERC20ABI from "../../blockchain/erc20abi.json";
import { KeyManager } from "../../utils/keyManager";
import { useMemo, useState } from "react";
import { UseAccounts } from "../accounts";
import { UseToken } from "../token";

export const UseAccount = () => {
    const [state, { dispatch }] = useGlobalContext();
    const { saveAccounts } = UseAccounts();
    const { getCoinBalance, getTokenBalance, sendCoin, sendToken, getTokenMetadata } = UseToken();

    const selectedAccount: EncryptedAccount = useMemo(() => {
        const selectedAccount = state.accounts.find((account: EncryptedAccount) => account.publicKey === state.selectedAddress)
        return selectedAccount;
    }, [state.accounts, state.selectedAddress]);

    const selectedChain: Chain = useMemo(() => {
        const selectedChain = state.chains.find((chain: Chain) => chain.chainId === state.selectedChainId);
        return selectedChain;
    }, [state.chains, state.selectedChainId]);

    const getTokenList = (): Token[] => {
        if (!accountAndChainValidation()) return [];
        const tokenList = selectedAccount.importedTokens.find((tokenListForChain: TokenListForChain) => tokenListForChain.chainId === selectedChain.chainId);
        if (!tokenList) return []
        return tokenList.tokenList;
    }

    const accountAndChainValidation = () => {
        try {
            if (!selectedAccount) throw new Error("selectedAccount is invalid!");
            if (!selectedChain) throw new Error("selectedChain is invalid!");
            return true;
        } catch (error) {
            // loadAccount();
            // todo
            // error modal
            return false
        }
    }

    const updateTokenListToAccounts = (updatedTokenList: Token[]) => {
        let updatedAccount = selectedAccount;
        updatedAccount.importedTokens.forEach((tokenListForChain: TokenListForChain) => {
            if (tokenListForChain.chainId === selectedChain.chainId) return updatedTokenList
            else return tokenListForChain;
        });
        let updatedAccounts = state.accounts;
        updatedAccounts.map((account: EncryptedAccount) => {
            if (account.publicKey === state.selectedAddress) return updatedAccount
            else return account;
        });
        saveAccounts(updatedAccounts);
    }

    const getChainBalance = () => {
        const tokenList = getTokenList();
        const value = tokenList.find((token: Token) => token.tokenSymbol === selectedChain.currencySymbol);
        return value?.tokenBalance;
    }

    const getTokenDatas = async (tokenAddress: string) => {
        const provider = new ethers.providers.JsonRpcProvider(selectedChain.rpcUrl);
        const data = await getTokenMetadata(tokenAddress, provider);
        return data;
    }

    const removeTokenFromList = (address: string) => {
        const tokenList = getTokenList();
        const newTokenList = tokenList.filter((token: Token) => token.address !== address);
        updateTokenListToAccounts(newTokenList);
    }

    const updateBalances = async () => {
        const provider = new ethers.providers.JsonRpcProvider(selectedChain.rpcUrl);
        let tokenList = getTokenList();

        // console.log(selectedAccount);
        const balancePromises = tokenList.map(async (token: Token) => {
            let balance;
            if (token.tokenSymbol === selectedChain.currencySymbol) balance = await getCoinBalance(selectedAccount.publicKey, provider);
            else balance = await getTokenBalance(provider, token.address, selectedAccount.publicKey, token.tokenDecimal);
            token.tokenBalance = Number(balance);
            return token;
        })
        const updatedTokenList: Token[] = await Promise.all(balancePromises);
        updateTokenListToAccounts(updatedTokenList);
    }

    const changeAccountName = (name: string, address: string) => {
        let updatedAccount = state.accounts.find((account: EncryptedAccount) => account.publicKey === address)
        updatedAccount.name = name;
        console.log(updatedAccount);
        const updatedAccounts = state.accounts;
        updatedAccounts.map((account: EncryptedAccount) => {
            if (account.publicKey === address) return updatedAccount
            else return updatedAccount;
        });
        saveAccounts(updatedAccounts);
    }

    const addTokenToList = (newTokenData: Token) => {
        const tokenList = getTokenList();
        const index = tokenList.findIndex((token: Token) => token.address === newTokenData.address);
        if (index !== -1) return false;
        tokenList.push(newTokenData);
        updateTokenListToAccounts(tokenList);
    }

    const send = (tokenAddress: string, amount: string, toAddress: string, tokenSymbol: string, decimal: number = 18) => {
        const provider = new ethers.providers.JsonRpcProvider(selectedChain.rpcUrl);
        const privateKey = KeyManager.decryptData(selectedAccount.encryptedPrivateKey, state.privatePassword);
        if (tokenSymbol === selectedChain.currencySymbol) sendCoin(toAddress, amount, provider, privateKey);
        else sendToken(tokenAddress, toAddress, amount, provider, privateKey, decimal);
    }

    const getGasFees = async (address: string, symbol: string, to: string, amount: string, decimal: number) => {
        const value = ethers.utils.parseUnits(amount, decimal);
        const provider = new ethers.providers.JsonRpcProvider(selectedChain.rpcUrl);
        const gasPrice = await provider.getGasPrice();
        // const gasPrice = ethers.utils.formatUnits(gasPriceBigNum, 9);
        if (symbol === selectedChain.currencySymbol) {
            try {
                const signer = new ethers.VoidSigner(address, provider);
                const gasLimit = await signer.estimateGas({ to, value });
                const maxFee = gasLimit.mul(ethers.BigNumber.from('2'));
                console.log(ethers.utils.formatEther(gasLimit.mul(gasPrice)), ethers.utils.formatEther(maxFee.mul(gasPrice)), ethers.utils.formatEther(gasLimit), ethers.utils.formatEther(maxFee));
                return {
                    gasFee: ethers.utils.formatEther(gasLimit.mul(gasPrice)),
                    maxFee: ethers.utils.formatEther(maxFee.mul(gasPrice)),
                }
            } catch (error) {
                console.log(error, "getGasFee of Coin");
                return false;
            }
        } else {
            try {
                console.log(address, to, value);
                const contract = new ethers.Contract(address, ERC20ABI, provider);
                const gasLimit = await contract.estimateGas.transfer(to, value);
                const maxFee = gasLimit.mul(ethers.BigNumber.from("2"));

                return {
                    gasFee: ethers.utils.formatUnits(gasLimit.mul(gasPrice), decimal),
                    maxFee: ethers.utils.formatUnits(maxFee.mul(gasPrice), decimal)

                };
            } catch (error) {
                console.log(error, "getGasFee of Token");
                return false;
            }
        }

    }

    return { getTokenList, addTokenToList, removeTokenFromList, updateBalances, changeAccountName, getGasFees, send, getTokenDatas, selectedChain, selectedAccount, getChainBalance }
}