interface ReducerObject {
  type: string
  payload: any
}

interface GlobalContextData {
  loading: boolean,
  encryptedWalletData: EncryptedWalletData?,
  walletData: WalletData?,
  accounts: EncryptedAccount[]
  chains: Chain[],
  histories: Histories,
  currentChainId: number?,
  selectedAddress: string,
  selectedChainId: string,
  currentAccountAddress: string?,
  unlockPassword: string,
  privatePassword: string,
  gasFee: string,
  maxFee: string,
}