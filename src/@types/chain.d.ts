interface Chain {
    name: string;
    rpcURL: string;
    chainId: number;
    currencySymbol: string;
    blockExplorer?: string;
}