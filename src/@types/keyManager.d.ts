
interface WalletKeyData {
	name: string
	unlockPassword: string
	privatePassword: string
}

interface WalletData {
	publicKey: string
	encryptedMnemonic: string
}

interface EncryptedWalletData {
	name: string
	encryptedData: string
}
