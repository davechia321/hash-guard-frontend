interface ChainHistory {
    chainId: number
    tokenHistories: TokenHistory[]
}

interface TokenHistory {
    address: string
    type: string
    from: string
    to: string
    amount: number
    gasLimit: number
    gasUsed: number
    baseGas: number
    priorityfee: number
    totalGas: number
    maxFeePerGas: number
    total: number
}

interface AccountHistory {
    address: string
    history: ChainHistory[]
}