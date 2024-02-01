import { ethers } from "ethers";
import { KeyManager } from "./keyManager";

const testWalletKeyData: WalletKeyData = {
	name: "Wallet-1",
	unlockPassword: "ZengDa555",
	privatePassword: "DesmondTan555",
}

let walletData: WalletData;
let encryptedWalletData: EncryptedWalletData;

describe('Wallet Creation', () => {
	test('creates a random wallet should be successed', () => {
		// const keyManager = new KeyManager();
		encryptedWalletData = KeyManager.createEncryptedWalletData(testWalletKeyData);
		expect(encryptedWalletData.name).toBe('Wallet-1');
		expect(encryptedWalletData.encryptedData).not.toBe("");
	})

	test("unlock wallet data should be successed", () => {
		walletData = KeyManager.unlockWalletData(encryptedWalletData, testWalletKeyData.unlockPassword);
		expect(ethers.utils.isAddress(walletData.publicKey)).toBe(true)
	})

	test("unlock mnemonic should be successed", () => {
		const mnemonic = KeyManager.unlockMnemonic(walletData.encryptedMnemonic, testWalletKeyData.privatePassword);
		expect(ethers.utils.isValidMnemonic(mnemonic)).toBe(true)
		
	})
});