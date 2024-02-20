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
  unlockPassword: "",
  privatePassword: "",
  selectedAddress: "",
  selectedChainId: "",
  histories: {},
  gasFee: "",
  maxFee: ""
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