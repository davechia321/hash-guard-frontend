import { BigNumber, ethers } from "ethers";
import { useGlobalContext } from "../../provider";


import ERC20ABI from "../../blockchain/erc20abi.json";
import { KeyManager } from "../../utils/keyManager";
import { useMemo } from "react";
import { UseAccounts } from "../accounts";

export const UseAccount = () => {
    const [state, { dispatch }] = useGlobalContext();
    const { loadAccount } = UseAccounts();

    const selectedAccount: EncryptedAccount = useMemo(() => {
        const selectedAccount = state.accounts.find((account: EncryptedAccount) => account.publicKey === state.selectedAddress)
        return selectedAccount;
    }, [state.accounts, state.selectedAddress]);

    const selectedChain: Chain = useMemo(() => {
        const selectedChain = state.chains.find((chain: Chain) => chain.chainId === state.selectedChainId);
        return selectedChain;
    }, [state.chains, state.selectedChainId]);

    const accountAndChainValidation = () => {
        try {
            if (!selectedAccount) throw new Error("selectedAccount is invalid!");
            if (!selectedChain) throw new Error("selectedChain is invalid!");
            return true;
        } catch (error) {
            loadAccount();
            // todo
            // error modal
            return false
        }
    }

    // public function
    const getTokenList = (): Token[] => {
        if (!accountAndChainValidation()) return [];
        const tokenList = selectedAccount.importedTokens.find((tokenListForChain: TokenListForChain) => tokenListForChain.chainId === selectedChain.chainId);
        if (!tokenList) return []
        return tokenList.tokenList;
    }

    const updateBalances = () => {
        // todo
        // update token balances for selected chain and selectedaddress to accounts state
    }



    const getSelectedBalance = async (selectedAccount: EncryptedAccount) => {
        try {
            if (state.selectedChain.rpcUrl !== '' && selectedAccount.publicKey !== '') {
                const balance = await getBalance(selectedAccount.publicKey);
                if (balance !== selectedAccount.balance[state.selectedChain.networkName]) {
                    selectedAccount.balance[state.selectedChain.networkName] = balance;
                    localStorage.setItem('selectedAccount', JSON.stringify(selectedAccount));
                    dispatch({
                        type: 'selectedAccount',
                        payload: selectedAccount
                    })
                }
            }
        } catch (error) {
            console.log('get Selected Balance');
        }
    }

    const getTokenMetadata = async (address: string) => {
        const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
        const contract = new ethers.Contract(address, ERC20ABI, provider);
        const symbol = await contract.symbol();
        const decimalBigNum = await contract.decimals();
        const decimal = ethers.utils.formatUnits(decimalBigNum, 0);
        return { symbol, decimal: Number(decimal) }

    }

    const addTokenList = (newTokenData: Token) => {
        const account: EncryptedAccount = state.selectedAccount;
        account.importedTokens[state.selectedChain.networkName] = { ...account.importedTokens[state.selectedChain.networkName], [newTokenData.tokenSymbol]: newTokenData };
        let accounts: EncryptedAccount[] = state.accounts;
        const upgradedAccounts = accounts.map((acc: EncryptedAccount) => {
            if (acc.name === account.name) {
                return account;
            } else {
                return acc;
            }
        });
        const lockedAccountsData: string[] = upgradedAccounts.map(account => {
            return KeyManager.encryptData(JSON.stringify(account), state.unlockPassword);
        })
        localStorage.setItem('accounts', JSON.stringify(lockedAccountsData));
        // const localDatas = JSON.parse(localStorage.getItem('accounts') || '[]');
        // const decryptedData: EncryptedAccount[] = localDatas?.map((data: string) => {
        //     return JSON.parse(KeyManager.decryptData(data, state.unlockPassword));
        // })
        // console.log(decryptedData);

        localStorage.setItem('selectedAccount', JSON.stringify(account));
        dispatch({
            type: 'selectedAccount',
            payload: account
        })
    }

    const getBalance = async (address: string) => {
        const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
        const balanceOf = await provider.getBalance(address);
        const balance = Number(ethers.utils.formatEther(balanceOf));
        return balance;
    }

    const getTokensBalance = async (account: EncryptedAccount) => {
        let tokensList = account.importedTokens[state.selectedChain.networkName] || {};
        Object.keys(tokensList).map(async (network: string) => {
            try {
                const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
                const contract = new ethers.Contract(tokensList[network].address, ERC20ABI, provider);
                const balanceBigNum = await contract.balanceOf(account.publicKey);
                const balance = ethers.utils.formatUnits(balanceBigNum, tokensList[network].tokenDecimal);
                tokensList[network].tokenBalance = Number(balance);
                //  = { ...tokensList[network], tokenBalance: Number(balance) };
                return tokensList[network];
            } catch (error) {
                console.log(error, "getTokensBalance");
            }
        })
    }

    const sendCoin = async (toAddress: string, amount: string, gasLimit: string, gasPrice: BigNumber) => {
        const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
        const privateKey = KeyManager.decryptData(state.selectedAccount.encryptedPrivateKey, state.privatePassword);
        const wallet = new ethers.Wallet(privateKey, provider);
        const amountToSend = ethers.utils.parseEther(Number(amount) ? amount : '0');
        try {
            const tx = await wallet.sendTransaction({
                to: toAddress,
                value: amountToSend,
                gasPrice,
                gasLimit
            })
            console.log(tx);
            await tx.wait();
            getSelectedBalance(state.selectedAccount);
        } catch (error) {
            console.log(error, "sendCoin");
        }
    }

    const sendToken = async (tokenAddress: string, toAddress: string, amount: string, gasLimit: string, gasPrice: BigNumber) => {
        try {
            const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
            const privateKey = KeyManager.decryptData(state.selectedAccount.encryptedPrivateKey, state.privatePassword);
            const wallet = new ethers.Wallet(privateKey, provider);
            const contract = new ethers.Contract(tokenAddress, ERC20ABI, wallet);
            const amountToSend = ethers.utils.parseEther(Number(amount) ? amount : '0');

            const tx = await contract.transfer(toAddress, amountToSend, { gasPrice, gasLimit });
            await tx.wait();
        } catch (error) {
            console.log(error, "send Token");
        }
    }

    const getGasFees = async (address: string, symbol: string, to: string, amount: string, decimal: number) => {
        const value = ethers.utils.parseUnits(amount, decimal);
        const provider = new ethers.providers.JsonRpcProvider(state.selectedChain.rpcUrl);
        const gasPrice = await provider.getGasPrice();
        // const gasPrice = ethers.utils.formatUnits(gasPriceBigNum, 9);
        if (symbol === state.selectedChain.currencySymbol) {
            try {
                const signer = new ethers.VoidSigner(address, provider);
                const gasLimit = await signer.estimateGas({ to, value });
                console.log(ethers.utils.formatEther(gasLimit));
                const maxFee = gasLimit.mul(ethers.BigNumber.from('50'));
                return {
                    gasFee: ethers.utils.formatEther(gasLimit.mul(gasPrice)),
                    maxFee: ethers.utils.formatEther(maxFee.mul(gasPrice)),
                    gasLimit: ethers.utils.formatUnits(gasLimit, 0),
                    gasPrice,
                }
            } catch (error) {
                console.log(error, "getGasFee of Coin");
                return false;
            }
        } else {
            try {
                const contract = new ethers.Contract(address, ERC20ABI, provider);
                const gasLimit = await contract.estimateGas.transfer(to, value);
                const maxFee = gasLimit.mul(ethers.BigNumber.from("50"));

                return {
                    gasFee: ethers.utils.formatUnits(gasLimit.mul(gasPrice), decimal),
                    maxFee: ethers.utils.formatUnits(maxFee.mul(gasPrice), decimal),
                    gasLimit: ethers.utils.formatUnits(gasLimit, 0),
                    gasPrice

                };
            } catch (error) {
                console.log(error, "getGasFee of Token");
                return false;
            }
        }

    }

    return { getSelectedBalance, getTokensBalance, getBalance, addTokenList, getTokenMetadata, sendCoin, sendToken, getGasFees }
}