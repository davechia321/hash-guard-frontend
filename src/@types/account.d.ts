interface Account {
    name: string,
    publicKey: string,
    privateKey: string,
}

interface Token {
    img?: string,
    address: string,
    tokenSymbol: string,
    tokenDecimal: number,
    tokenBalance: number
}

interface TokenListForChain {
    chainId: number,
    tokenList: Token[]
}

interface EncryptedAccount {
    name: string,
    publicKey: string,
    encryptedPrivateKey: string,
    isImported: boolean,
    importedTokens: TokenListForChain[]
}