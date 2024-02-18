import React from 'react';
import { useReducer, useMemo } from "react";
import { createContext, useContext } from "react";

const INIT_STATE: GlobalContextData = {
  loading: false,
  encryptedWalletData: null,
  walletData: null,
  accounts: [],
  chains: [],
  currentChainId: null,
  currentAccountAddress: null,
  unloackPassword: "",
  privatePassword: "",
  histories: {},
  selectedChain: {
    networkName: '',
    chainId: 0,
    currencySymbol: '',
    rpcUrl: '',
    explorerUrl: '',
    network: '',
    img: ''
  },
  selectedAccount: {
    name: '',
    encryptedPrivateKey: '',
    isImported: false,
    publicKey: '',
    balance: {},
    importedTokens: {}
  },
  gasFee: '',
  maxFee: ''
}

// create context
const GlobalContext = createContext<any>({});
const reducer = (state: GlobalContextData, { type, payload }: ReducerObject) => {
  return { ...state, [type]: payload };
}

// use contexts
function useGlobalContext() {
  return useContext(GlobalContext);
}

const Provider = ({ children }: any) => {
  const [state, dispatch] = useReducer(reducer, INIT_STATE);

  return (
    <GlobalContext.Provider
      value={useMemo(() => [
        state, { dispatch }
      ], [state])}
    >
      {children}
    </GlobalContext.Provider>
  )
}

export { GlobalContext, useGlobalContext, Provider };