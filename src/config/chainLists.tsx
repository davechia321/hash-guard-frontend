export const ChainLists = {
    ethereum: {
        chainId: 1,
        rpcUrl: 'https://ethereum.publicnode.com',
        currencySymbol: 'ETH',
        networkName: 'Ethereum Mainnet',
        explorerUrl: 'https://etherscan.io',
        network: 'mainnet',
        img: '../assets/images/chains/ethereum.png'
    },
    binance: {
        chainId: 56,
        rpcUrl: 'https://bsc.drpc.org/',
        currencySymbol: 'BNB',
        networkName: 'BNB Chain',
        explorerUrl: 'https://bscscan.com/',
        network: 'mainnet',
        img: '../assets/images/chains/bnb.png'
    },
    arbitrum: {
        chainId: 42161,
        rpcUrl: 'https://arb-pokt.nodies.app/',
        currencySymbol: 'ETH',
        networkName: 'Arbitrum One',
        explorerUrl: 'https://explorer.arbitrum.io',
        network: 'mainnet',
        img: '../assets/images/chains/arbitrum.svg'
    },
    avalanche: {
        chainId: 43114,
        rpcUrl: 'https://avax.meowrpc.com/',
        currencySymbol: 'AVAX',
        networkName: 'Avalanche Network C-Chain',
        explorerUrl: 'https://snowtrace.io/',
        network: 'mainnet',
        img: '../assets/images/chains/avalanche.png'
    },
    base: {
        chainId: 8453,
        rpcUrl: 'https://base.drpc.org/',
        currencySymbol: 'ETH',
        networkName: 'Base Mainnet',
        explorerUrl: 'https://basescan.org/',
        network: 'mainnet',
        img: '../assets/images/chains/base.png'
    },
    celo: {
        chainId: 42220,
        rpcUrl: 'https://celo-mainnet.infura.io/',
        currencySymbol: 'CELO',
        networkName: 'Celo Mainnet',
        explorerUrl: 'https://celoscan.io/',
        network: 'mainnet',
        img: '../assets/images/chains/celo.svg'
    },
    gnosis: {
        chainId: 100,
        rpcUrl: 'https://gnosis.publicnode.com/',
        currencySymbol: 'XDAI',
        networkName: 'Gnosis',
        explorerUrl: 'https://gnosisscan.io/',
        network: 'mainnet',
        img: '../assets/images/chains/gnosis.svg'
    },
    optimism: {
        chainId: 10,
        rpcUrl: 'https://op-pokt.nodies.app/',
        currencySymbol: 'ETH',
        networkName: 'OP Mainnet',
        explorerUrl: 'https://optimistic.etherscan.io/',
        network: 'mainnet',
        img: '../assets/images/chains/op.svg'
    },
    polygon: {
        chainId: 137,
        rpcUrl: 'https://polygon-pokt.nodies.app/',
        currencySymbol: 'MATIC',
        networkName: 'Polygon Mainnet',
        explorerUrl: 'https://polygonscan.com/',
        network: 'mainnet',
        img: '../assets/images/chains/polygon.png'
    },
    zksync: {
        chainId: 324,
        rpcUrl: 'https://1rpc.io/zksync2-era/',
        currencySymbol: 'ETH',
        networkName: 'zkSync Era Mainnet',
        explorerUrl: 'https://explorer.zksync.io/',
        network: 'mainnet',
        img: '../assets/images/chains/zksync.svg'
    },
}

export const defaultTestChainLists = {
    goerli: {
        chainId: 5,
        rpcUrl: 'https://gateway.tenderly.co/public/goerli',
        currencySymbol: 'GoerliETH',
        networkName: 'Goerli',
        explorerUrl: 'https://goerli.etherscan.io',
        network: 'testnet',
    }
}