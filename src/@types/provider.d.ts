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
  currentAccountAddress: string?,
  unloackPassword: string,
  privatePassword: string,
  selectedChain: Chain,
  selectedAccount: EncryptedAccount,
  gasFee: string,
  maxFee: string,
}