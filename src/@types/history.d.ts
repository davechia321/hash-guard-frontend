interface Histories {
    [key: string]: ChainHistory
}

interface ChainHistory {
    [key: string]: TokenHistory
}

interface TokenHistory {
    [key: string]: {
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
}