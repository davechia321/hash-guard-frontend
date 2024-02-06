interface Account {
    name: string,
    publicKey: string,
    privateKey: string,
}

interface EncryptedAccount {
    name: string,
    isImported: boolean,
    publicKey: string,
    encryptedPrivateKey: string,
    balance: number
}