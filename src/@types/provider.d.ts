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
  currentChainId: number?,
  currentAccountAddress: string?,
  unloackPassword: string,
  privatePassword: string,
  selectedChain: Chain,
  selectedAccount: EncryptedAccount
}