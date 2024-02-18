interface Account {
    name: string,
    publicKey: string,
    privateKey: string,
}

interface Token {
    address: string,
    tokenSymbol: string,
    tokenDecimal: number,
    tokenBalance: number
}

interface EncryptedAccount {
    name: string,
    isImported: boolean,
    publicKey: string,
    encryptedPrivateKey: string,
    balance: {
        [key: string]: number
    },
    importedTokens: {
        [key: string]: Token
    }
}