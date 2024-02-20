import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Stack, Tab, Tabs, Typography } from "@mui/material";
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

import { textEllipsis } from "../../utils";
import { useGlobalContext } from "../../provider";
import { Layout } from "../../components/layout";
import { GlobalSpacing } from "../../components/layout/common";
import { CustomTabPanel } from "../../components/tap/customTap";
import { UseAccounts } from "../../state/accounts";
import { UseAccount } from "../../state/account";
import { Item } from "../../components/Item";
import { ImportTokenModal } from "./importToken";

const Dashboard = () => {
	const navigate = useNavigate();
	const [state] = useGlobalContext();
	const { selectedAccount, selectedChain, getTokenList } = UseAccount();
	const { addInternalAccount } = UseAccounts();

	const [tabValue, setTabValue] = React.useState(1);
	const [tokenModal, setTokenModal] = useState<boolean>(false);

	const [copied, setCopied] = useState(false);
	const [importedTokens, setImportedTokens] = useState<Token[]>([]);
	const [balance, setBalance] = useState(0);

	useEffect(() => {
		const accounts = localStorage.getItem('accounts');
		if (state.walletData && state.privatePassword !== '' && !accounts) {
			console.log("================================================================================================================================================================================================")
			addInternalAccount('Account1');
		}
	}, [state.walletData, state.privatePassword]);

	useEffect(() => {
		const tokenList = getTokenList();
		setImportedTokens(tokenList);
		const value = tokenList.find((token: Token) => token.tokenSymbol === selectedChain.currencySymbol);
		if (value !== undefined && value !== null) {
			setBalance(value.tokenBalance);
		} else {
			setBalance(0);
		}
	}, [selectedAccount, selectedChain]);

	const onChangeTab = (e: any, newValue: number) => {
		setTabValue(newValue)
	}

	const onCopyAddress = () => {
		navigator.clipboard.writeText(selectedAccount.publicKey);
		setCopied(true);
		setTimeout(() => {
			setCopied(false);
		}, 2000);
	}

	const onImportTokenModalOpen = () => setTokenModal(true);
	const onImportTokenModalClose = () => setTokenModal(false);


	const onSendClick = () => {
		navigate('/send');
	}

	return (
		<Layout>
			<DashboardWrpper>
				<AddressContainer onClick={onCopyAddress}>
					<Typography variant="h6">
						{textEllipsis(selectedAccount ? selectedAccount.publicKey : '', 7)}
					</Typography>
					{copied ?
						<DoneAllIcon fontSize="small" /> :
						<ContentCopyIcon fontSize="small" />
					}
				</AddressContainer>

				<Typography variant="h1">
					{balance.toFixed(4)} {selectedChain?.currencySymbol || ''}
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
									img={selectedChain?.img || ''}
									chainImg={selectedChain?.img || ''}
									networkName={selectedChain?.networkName || ''}
									currencySymbol={selectedChain?.currencySymbol || ''}
									balance={balance}
								/>
								{/* {Object.keys(importedTokens[selectedChain.networkName] || {}).map((network: string, key: number) => {
									const token = importedTokens[selectedChain.networkName][network];
									console.log(token, "token");
									return (
										< Item
											img=""
											chainImg={selectedChain.img || ''}
											balance={token.tokenBalance}
											currencySymbol={token.tokenSymbol}
											networkName={token.tokenSymbol}
											key={key}
											address={token.address}
										/>
									)
								}
								)} */}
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
			<ImportTokenModal
				tokenModal={tokenModal}
				onImportTokenModalClose={onImportTokenModalClose}
			/>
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