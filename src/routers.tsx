import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NotificationContainer } from 'react-notifications';
import 'react-notifications/lib/notifications.css';

import { Dashboard } from './pages/dashboard/dashboard';
import { useGlobalContext } from './provider';
import { Loading } from './components/Loading';
import { Welcome } from './pages/welcome';
import { OnBoarding } from './pages/onBoardiing';
import { CreateWallet } from './pages/createWallet';
import { RestoreWallet } from './pages/restoreWallet';
import { RestoreOnline } from './pages/restoreOnline';
import { RestoreFile } from './pages/restoreFile';
import { UnlockWallet } from './pages/unlockWallet';
import { AddNetwork } from './pages/addNetwork';
import { CurrentNetworks } from './pages/currentNetworks';
import { AddNetworkManually } from './pages/addNetworkManually';
import { TokenAsset } from './pages/tokenAssets';
import { Send } from './pages/send';

export const Routers = () => {
  const [state] = useGlobalContext();

  return (
    <BrowserRouter>
      <Routes>
        <Route path='*' element={<Dashboard />} />
        <Route path='/welcome' element={<Welcome />} />
        <Route path='/obboarding' element={<OnBoarding />} />
        <Route path='/createwallet' element={<CreateWallet />} />
        <Route path='/restorewallet' element={<RestoreWallet />} />
        <Route path='/restoreonline' element={<RestoreOnline />} />
        <Route path='/restorefile' element={<RestoreFile />} />
        <Route path='/unlockwallet' element={<UnlockWallet />} />
        <Route path='/settings/network' element={<CurrentNetworks />} />
        <Route path='/settings/addnetwork' element={<AddNetwork />} />
        <Route path='/settings/addnetwork/manually' element={<AddNetworkManually />} />
        <Route path='/asset/:id' element={<TokenAsset />} />
        <Route path='/send/:id' element={<Send />} />
      </Routes>

      <NotificationContainer />
      <Loading state={state.loading} opacity={0.9} />
    </BrowserRouter>
  )
}