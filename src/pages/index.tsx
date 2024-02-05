import React, { useEffect } from "react";
import { Box, Stack, Tab, Tabs, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

/* Icons */
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CameraswitchIcon from '@mui/icons-material/Cameraswitch';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import CachedIcon from '@mui/icons-material/Cached';
import AddIcon from '@mui/icons-material/Add';

import { textEllipsis } from "../utils";
import { useGlobalContext } from "../provider";
import { KeyManager } from "../utils/keyManager";
import { Layout } from "../components/layout";
import { GlobalSpacing } from "../components/layout/common";
import { CustomTabPanel } from "../components/tap/customTap";
import { ethereumImg, usdtImg } from "../assets/image";
import { UseAccounts } from "../state/accounts";
const tempAddr = "0xF5B58d7d691EDD32CbBb2F841d91B8eAB4cB1D72";

const Dashboard = () => {
	const navigate = useNavigate();
	const [state, { dispatch }] = useGlobalContext();
	const { addInternalAccount, loadAccounts } = UseAccounts();


	const checkAccounts = () => {
		const accounts = localStorage.getItem('accounts');
		if (!accounts) {
			const encryptedWalletData = localStorage.getItem('encryptedWalletData');
			if (encryptedWalletData) {
				const decryptData = JSON.parse(KeyManager.decryptData(JSON.parse(encryptedWalletData).encryptedData, state.unlockPassword));
				dispatch({
					type: 'walletData',
					payload: { encryptedMnemonic: decryptData.encryptedMnemonic }
				})
			} else {
				navigate('/unlockwallet');
			}
		} else {
			if (!state.unlockPassword) { return navigate('/unlockwallet') }
			loadAccounts();
		}
	}

	useEffect(() => {
		checkAccounts();
	}, [])

	useEffect(() => {
		const accounts = localStorage.getItem('accounts');
		if (state.walletData && state.privatePassword !== '' && !accounts) {
			addInternalAccount('Account1');
		}
	}, [state.walletData, state.privatePassword])

	const [tabValue, setTabValue] = React.useState(1);

	const onChangeTab = (e: any, newValue: number) => {
		setTabValue(newValue)
	}

	const onCopyAddress = () => {

	}

	return (
		<Layout>
			<DashboardWrpper>
				<AddressContainer onClick={onCopyAddress}>
					<Typography variant="h6">
						{textEllipsis(tempAddr, 7)}
					</Typography>

					<ContentCopyIcon fontSize="small" />
				</AddressContainer>

				<Typography variant="h1">
					0 ETH
				</Typography>

				<Stack gap={2} direction="row" alignItems="center">
					<ActiveButtonContainer>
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
								<TokenItem>
									<TokenAvatarContainer symbol="ETH">
										<Stack className="token_container">
											<img alt="" src={ethereumImg} className="token_img" />
											<img alt="" src={ethereumImg} className="mm_avatar_token_img" />
										</Stack>

										<img alt="" src={ethereumImg} className="chain_img" />
									</TokenAvatarContainer>

									<Stack gap={0.5} direction="column">
										<Typography variant="h5" component="h4">
											Ethereum
										</Typography>

										<Typography variant="h5">
											0 ETH
										</Typography>
									</Stack>
								</TokenItem>

								<TokenItem>
									<TokenAvatarContainer symbol="ETH">
										<Stack className="token_container">
											<img alt="" src={usdtImg} className="token_img" />
											<img alt="" src={usdtImg} className="mm_avatar_token_img" />
										</Stack>

										<img alt="" src={ethereumImg} className="chain_img" />
									</TokenAvatarContainer>

									<Stack gap={0.5} direction="column">
										<Typography variant="h5" component="h4">
											USDT
										</Typography>

										<Typography variant="h5">
											0 USDT
										</Typography>
									</Stack>
								</TokenItem>
							</Stack>

							<ActiveItemContainer>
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

const TokenItem = styled(Stack)(({ theme }) => ({
	gap: 15,
	display: "flex",
	flexDirection: "row",
	padding: "10px 20px",
	cursor: "pointer",

	h4: {
		fontWeight: 500,
	},

	'&:hover': {
		backgroundColor: theme.palette.common.primaryDark,
	},
}))

const TokenAvatarContainer = styled(Stack)<{ symbol?: string }>(({ theme, symbol = "" }) => ({
	position: "relative",

	img: {
		borderRadius: 50,
	},

	'.token_container': {
		width: 35,
		height: 35,
		padding: 6,
		position: "relative",
		overflow: "hidden",
		borderRadius: 50,
		backgroundColor: theme.palette.common.primaryBorder,

		'.mm_avatar_token_img': {
			position: "absolute",
			filter: 'blur(20px)',
		},

		'.token_img': {
			width: "100%",
			height: "100%",
		},
	},

	'.chain_img': {
		width: 17,
		height: 17,
		position: "absolute",
		top: "14%", right: "14%",
		transform: "scale(1) translate(50%, -50%)",
		transformOrigin: "100% 0%",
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