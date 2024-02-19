import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Divider, Stack, Tab, Tabs, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

/* Icons */
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CameraswitchIcon from '@mui/icons-material/Cameraswitch';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import CachedIcon from '@mui/icons-material/Cached';
import AddIcon from '@mui/icons-material/Add';
import DoneAllIcon from '@mui/icons-material/DoneAll';

import { textEllipsis } from "../utils";
import { useGlobalContext } from "../provider";
import { Layout } from "../components/layout";
import { GlobalSpacing } from "../components/layout/common";
import { CustomTabPanel } from "../components/tap/customTap";
import { ethereumImg, usdtImg } from "../assets/image";
import { UseAccounts } from "../state/accounts";
import { UseAccount } from "../state/account";
import { Item } from "../components/Item";
import { CustomModal } from "../components/modal/customModal";
import { CustomTextFieldLabel } from "../components/input/customTextField";
import { ActiveButton } from "../components/button/customButton";

const Dashboard = () => {
	const [state] = useGlobalContext();
	const navigate = useNavigate();
	const { addInternalAccount } = UseAccounts();
	const { getSelectedBalance, getTokensBalance, getTokenMetadata, addTokenList } = UseAccount();
	const [tabValue, setTabValue] = React.useState(1);
	const [tokenModal, setTokenModal] = useState<boolean>(false);

	const [tokenContractAddress, setTokenContractAddress] = useState<string>('');
	const [tokenSymbol, setTokenSymbol] = useState<string>('');
	const [tokenDecimal, setTokenDecimal] = useState<number>(0);
	const [copied, setCopied] = useState(false);
	const [importedTokens, setImportedTokens] = useState<any>({});
	const [balance, setBalance] = useState(0);

	useEffect(() => {
		const accounts = localStorage.getItem('accounts');
		if (state.walletData && state.privatePassword !== '' && !accounts) {
			addInternalAccount('Account1');
		}
	}, [state.walletData, state.privatePassword]);

	useEffect(() => {
		const value = state.selectedAccount.balance[state.selectedChain.networkName];
		if (value !== undefined && value !== null) {
			setBalance(value);
		} else {
			setBalance(0);
		}
	}, [state.selectedAccount.balance[state.selectedChain.networkName], state.selectedChain]);

	useEffect(() => {
		console.log(state.selectedAccount);
		if (state.selectedAccount && state.selectedChain) {
			getSelectedBalance(state.selectedAccount);
			setImportedTokens(state.selectedAccount.importedTokens);
		}
	}, [state.selectedAccount, state.selectedChain])

	useEffect(() => {
		(async () => {
			if (tokenContractAddress.length !== 42) return;
			if (!/^(0x)?[0-9a-f]{40}$/i.test(tokenContractAddress)) return;
			const tokenMetadata = await getTokenMetadata(tokenContractAddress);
			setTokenSymbol(tokenMetadata.symbol);
			setTokenDecimal(tokenMetadata.decimal);
		})()
	}, [tokenContractAddress])

	useEffect(() => {
		getTokensBalance(state.selectedAccount);
	}, [state.selectedAccount])

	const onChangeTab = (e: any, newValue: number) => {
		setTabValue(newValue)
	}

	const onCopyAddress = () => {
		navigator.clipboard.writeText(state.selectedAccount.publicKey);
		setCopied(true);
		setTimeout(() => {
			setCopied(false);
		}, 2000);
	}

	const onImportTokenModalOpen = () => setTokenModal(true);
	const onImportTokenModalClose = () => setTokenModal(false);

	const handleImportToken = () => {
		addTokenList({ address: tokenContractAddress, tokenBalance: 0, tokenDecimal, tokenSymbol });
		onImportTokenModalClose();
	}


	const onSendClick = () => {
		navigate('/send');
	}

	return (
		<Layout>
			<DashboardWrpper>
				<AddressContainer onClick={onCopyAddress}>
					<Typography variant="h6">
						{textEllipsis(state.selectedAccount ? state.selectedAccount.publicKey : '', 7)}
					</Typography>
					{copied ?
						<DoneAllIcon fontSize="small" /> :
						<ContentCopyIcon fontSize="small" />
					}
				</AddressContainer>

				<Typography variant="h1">
					{balance.toFixed(4)} {state.selectedChain.currencySymbol}
				</Typography>

				<Stack gap={2} direction="row" alignItems="center">
					<ActiveButtonContainer onClick={onSendClick} >
						<Stack className="activeicon-container">
							<NorthEastIcon fontSize="small" />
						</Stack>

						<Typography variant="h6">
							Send
						</Typography>
					</ActiveButtonContainer>

					<ActiveButtonContainer disabled>
						<Stack className="activeicon-container">
							<SwapHorizIcon fontSize="small" />
						</Stack>

						<Typography variant="h6">
							Swap
						</Typography>
					</ActiveButtonContainer>

					<ActiveButtonContainer disabled>
						<Stack className="activeicon-container">
							<CameraswitchIcon fontSize="small" />
						</Stack>

						<Typography variant="h6">
							Bridge
						</Typography>
					</ActiveButtonContainer>

					<ActiveButtonContainer disabled>
						<Stack className="activeicon-container">
							<TrendingUpIcon fontSize="small" />
						</Stack>

						<Typography variant="h6">
							Portfolio
						</Typography>
					</ActiveButtonContainer>
				</Stack>

				<Box width="100%" maxWidth={800}>
					<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
						<Tabs value={tabValue} onChange={onChangeTab} aria-label="basic tabs example">
							<Tab label="Item One" value={1} />
							<Tab label="Item Two" value={2} />
						</Tabs>
					</Box>

					<CustomTabPanel value={tabValue} index={1}>
						<TabContainer>
							<Stack gap={0.5} direction="column">
								<Item
									img={state.selectedChain.img}
									chainImg={state.selectedChain.img}
									networkName={state.selectedChain.networkName}
									currencySymbol={state.selectedChain.currencySymbol}
									balance={balance}
								/>
								{Object.keys(importedTokens[state.selectedChain.networkName] || {}).map((network: string, key: number) => {
									const token = importedTokens[state.selectedChain.networkName][network];
									console.log(token, "token");
									return (
										< Item
											img=""
											chainImg={state.selectedChain.img}
											balance={token.tokenBalance}
											currencySymbol={token.tokenSymbol}
											networkName={token.tokenSymbol}
											key={key}
											address={token.address}
										/>
									)
								}
								)}
							</Stack>

							<ActiveItemContainer onClick={onImportTokenModalOpen}>
								<AddIcon fontSize="small" />
								<Typography variant="h5">Import tokens</Typography>
							</ActiveItemContainer>

							<ActiveItemContainer>
								<CachedIcon fontSize="small" />
								<Typography variant="h5">Refresh list</Typography>
							</ActiveItemContainer>

							<ActiveItemContainer>
								<LiveHelpIcon fontSize="small" />
								<Typography variant="h5">HashGuard support</Typography>
							</ActiveItemContainer>
						</TabContainer>
					</CustomTabPanel>

					<CustomTabPanel value={tabValue} index={2}>
						<TabContainer alignItems="center">
							<Typography variant="h5" sx={{ opacity: 0.5 }}>
								You have no transactions
							</Typography>

							<ActiveItemContainer>
								<LiveHelpIcon fontSize="small" />
								<Typography variant="h5">HashGuard support</Typography>
							</ActiveItemContainer>
						</TabContainer>
					</CustomTabPanel>
				</Box>
			</DashboardWrpper>

			<CustomModal title="Import Token"
				open={tokenModal}
				onClose={onImportTokenModalClose}
				searchState={false}
				searchLabel=""
				modalType="moreDetails"
			>
				<Stack direction="column">
					<Divider />

					<Stack gap={2} direction="column" padding={2}>

						<Stack gap={2} direction="column">
							<CustomTextFieldLabel label="Token contract address" onChange={setTokenContractAddress} />
							<CustomTextFieldLabel value={tokenSymbol} label="Token symbol" onChange={setTokenSymbol} />
							<CustomTextFieldLabel value={tokenDecimal} label="Token Decimal" type="number" onChange={setTokenDecimal} />
						</Stack>

						<ActiveButton onClick={handleImportToken}>
							<Typography variant="h5">Import</Typography>
						</ActiveButton>
					</Stack>
				</Stack>
			</CustomModal>
		</Layout>
	)
}

const DashboardWrpper = styled(GlobalSpacing)(({ theme }) => ({
	gap: 30,
	display: "flex",
	flexDirection: "column",
	alignItems: "center",

	paddingTop: 20,
	paddingBottom: 20,

	h1: {
		fontWeight: 500,
		lineHeight: "1rem",
	},

	[theme.breakpoints.down("sm")]: {
		gap: 20,
		paddingTop: 15,
		paddingBottom: 15,
	}
}))

const TabContainer = styled(Stack)(({ theme }) => ({
	gap: 30,
	display: "flex",
	flexDirection: "column",

	paddingTop: 20,
	paddingBottom: 20,

	[theme.breakpoints.down("sm")]: {
		gap: 20,
		paddingTop: 15,
		paddingBottom: 15,
	}
}))

const AddressContainer = styled(Stack)(({ theme }) => ({
	gap: 5,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",

	cursor: "pointer",
	borderRadius: 50,
	padding: "8px 15px",
	backgroundColor: theme.palette.common.primaryLight,

	svg: {
		fontSize: 13,
	},

	"h6, svg": {
		fontWeight: 400,
		lineHeight: "1rem",
		color: theme.palette.common.primaryMain,
	},
}))

const ActiveButtonContainer = styled(Stack)<{ disabled?: any }>(({ theme, disabled = "" }) => ({
	gap: 5,
	display: "flex",
	flexDirection: "column",
	alignItems: "center",

	cursor: "pointer",
	opacity: !!disabled ? 0.5 : 1,

	'.activeicon-container': {
		width: 35,
		height: 35,
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",

		borderRadius: 50,
		color: theme.palette.common.white,
		backgroundColor: theme.palette.common.primaryMain,
	}
}))

const ActiveItemContainer = styled(Stack)(({ theme }) => ({
	gap: 5,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	cursor: "pointer",

	"h5, svg": {
		fontWeight: 500,
		color: theme.palette.common.primaryMain,
	},
}))

export { Dashboard };