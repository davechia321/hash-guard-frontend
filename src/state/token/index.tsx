import { ethers } from "ethers"

import ERC20ABI from "../../blockchain/erc20abi.json";
import { UseHistories } from "../histories";

export const UseToken = () => {
    const { saveHistories } = UseHistories();
    const getTokenMetadata = async (address: string, provider: ethers.providers.JsonRpcProvider) => {
        try {
            if (!/^(0x)?[0-9a-f]{40}$/i.test(address)) throw new Error("address is invalid!");
            if (!provider) throw new Error("provider is invalid!");
            const contract = new ethers.Contract(address, ERC20ABI, provider);
            const symbol = await contract.symbol();
            const decimalBigNum = await contract.decimals();
            const decimal = ethers.utils.formatUnits(decimalBigNum, 0);
            return { symbol, decimal: Number(decimal) }
        } catch (error) {
            console.log("get Token Metadata Error:", error);
            return { symbol: '', decimal: 0 }
        }
    }

    const getCoinBalance = async (address: string, provider: ethers.providers.JsonRpcProvider) => {
        try {
            const balanceOf = await provider.getBalance(address);
            const balance = Number(ethers.utils.formatEther(balanceOf));
            return balance;
        } catch (error) {
            console.log("get Coin Balance Error:", error);
            return false;
        }
    }

    const getTokenBalance = async (provider: ethers.providers.JsonRpcProvider, tokenAddress: string, address: string, tokenDecimal: number) => {
        try {
            const contract = new ethers.Contract(tokenAddress, ERC20ABI, provider);
            const balanceBigNum = await contract.balanceOf(address);
            const balance = ethers.utils.formatUnits(balanceBigNum, tokenDecimal);
            return balance;
        } catch (error) {
            console.log("get Token Balance Error:", error);
            return false;
        }
    }

    const sendCoin = async (toAddress: string, amount: string, provider: ethers.providers.JsonRpcProvider, privateKey: string) => {
        console.log("send coin");
        const wallet = new ethers.Wallet(privateKey, provider);
        const amountToSend = ethers.utils.parseEther(Number(amount) ? amount : '0');
        let history: TokenHistory = {
            address: '0x0000000000000000000000000000000000000000',
            type: '',
            txHash: '',
            from: wallet.address,
            to: toAddress,
            amount: Number(amount),
            nonce: 0,
            gasLimit: 0,
            gasUsed: 0,
            baseGas: 0,
            priorityfee: 0,
            totalGas: 0,
            maxFeePerGas: 0,
            total: 0,
        }
        try {
            const gasEstimate = await wallet.estimateGas({
                to: toAddress,
                value: amountToSend
            });
            const gasEstimateNumber = gasEstimate.toNumber();
            const gasLimit = Math.ceil(gasEstimateNumber * 3);
            console.log(gasEstimateNumber, gasLimit);
            const tx = await wallet.sendTransaction({
                to: toAddress,
                value: amountToSend,
                gasLimit: gasLimit
            })
            console.log(tx);
            const data = await tx.wait();
            history = {
                ...history,
                nonce: tx.nonce,
                txHash: data.transactionHash,
                gasLimit: Number(ethers.utils.formatEther(tx.gasLimit)),
                gasUsed: Number(ethers.utils.formatEther(data.gasUsed)),
            }
            return history;
        } catch (error) {
            console.log("send Coin Error:", error);
        }
    }

    const sendToken = async (tokenAddress: string, toAddress: string, amount: string, provider: ethers.providers.JsonRpcProvider, privateKey: string) => {
        console.log("send Token");
        try {
            const wallet = new ethers.Wallet(privateKey, provider);
            const contract = new ethers.Contract(tokenAddress, ERC20ABI, wallet);
            const amountToSend = ethers.utils.parseEther(Number(amount) ? amount : '0');
            const tx = await contract.transfer(toAddress, amountToSend);
            console.log(tx);
            await tx.wait();
            // return true;
        } catch (error) {
            console.log("send Token Error:", error);
        }
    }

    return {
        getTokenMetadata,
        getCoinBalance,
        getTokenBalance,
        sendCoin,
        sendToken
    }
}