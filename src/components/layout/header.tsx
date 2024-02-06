import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";

import { GlobalSpacing } from "./common";
import { SelectChain } from "../seleteChain";
import { SelectAccount } from "../selectAcount";
import { SettingMenu } from "../settingMenu";
import { useGlobalContext } from "../../provider";
import { KeyManager } from "../../utils/keyManager";
import { UseAccounts } from "../../state/accounts";

const Header = () => {
	const navigate = useNavigate();
	const [state, { dispatch }] = useGlobalContext();
	const { loadAccounts, getBalances } = UseAccounts();

	const checkAccounts = () => {
		const accounts = localStorage.getItem('accounts');
		const encryptedWalletData: any = localStorage.getItem('encryptedWalletData');
		console.log(encryptedWalletData, state.unlockPassword);
		if (!encryptedWalletData) {
			return navigate('/unlockwallet');
		}

		if (!state.unlockPassword) {
			return navigate('/unlockwallet');
		}
		const decryptData = JSON.parse(KeyManager.decryptData(JSON.parse(encryptedWalletData).encryptedData, state.unlockPassword));
		dispatch({
			type: 'walletData',
			payload: { encryptedMnemonic: decryptData.encryptedMnemonic }
		});

		if (!accounts) {
		} else if (!state.unlockPassword) {
			return navigate('/unlockwallet');
		} else {
			loadAccounts();
		}
	};

	useEffect(() => {
		checkAccounts();
	}, []);

	useEffect(() => {
		if (state.accounts.length > 0)
			getBalances();
	}, [state.accounts])

	return (
		<HeaderWrapper>
			<SelectChain />
			<SelectAccount />
			<SettingMenu />
		</HeaderWrapper>
	)
}

const HeaderWrapper = styled(GlobalSpacing)(({ theme }) => ({
	zIndex: 55,
	minHeight: 64,
	boxShadow: `0 2px 16px 0 ${theme.palette.common.mainShadow}`,

	gap: 10,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
}))

export { Header };