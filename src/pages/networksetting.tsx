import { useState } from "react";
import { Breadcrumbs, Divider, Stack, Typography, colors } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from '@mui/icons-material/Close';
import HttpsIcon from '@mui/icons-material/Https';
import CheckIcon from '@mui/icons-material/Check';

import { Layout } from "../components/layout";
import { GlobalSpacing } from "../components/layout/common";
import { CustomTextFieldLabel, SearchField } from "../components/input/customTextField";
import { ActiveButton, OutlineButton } from "../components/button/customButton";
import { arbitrumImg, avalancheImg, baseImg, bnbImg, celoImg, ethereumImg, gnosisImg, lineaImg, opImg, polygonImg, zksyncImg } from "../assets/image";
import { useNavigate } from "react-router-dom";
import { PrimaryTypography } from "../components/typography";

const chainColors: any = {
	5: "#1098fc",
	11155111: "#cfb5f0",
	59140: "#62dfff"
}

const NetworkSettingHeader = () => {
	const navigate = useNavigate();
	const [searchValue, setSearchValue] = useState<string>("");

	const onChangeValue = ({ target }: any) => {
		setSearchValue(target.value)
	}

	const onToDashboard = () => {
		navigate("/")
	}

	return (
		<Stack gap={1} direction="row" justifyContent="space-between" alignItems="center">
			<SearchField value={searchValue}
				onChange={onChangeValue}
				placeholder="Search"
				sx={{ width: 250 }}
			/>

			<Stack sx={{ cursor: "pointer" }} onClick={onToDashboard}>
				<CloseIcon fontSize="small" />
			</Stack>
		</Stack>
	)
}

const CurrentNetworks = () => {
	const navigate = useNavigate();
	const [searchNetwork, setSearchNetwork] = useState<string>("");

	const onChangeSearchNetwork = ({ target }: any) => {
		setSearchNetwork(target.value)
	}

	const onToAddNetwork = () => {
		navigate("/settings/addnetwork")
	}

	return (
		<Layout>
			<Stack direction="column" alignItems="center">
				<AddNetworkContainer>
					<NetworkSettingHeader />

					<Stack gap={1} direction="row" justifyContent="space-between" alignItems="center">
						<Typography variant="h3">
							Networks
						</Typography>

						<ActiveButton onClick={onToAddNetwork}>
							<Typography variant="h5">
								Add a network
							</Typography>
						</ActiveButton>
					</Stack>

					<Stack direction="column">
						<Divider />

						<Stack direction="row">
							<Stack flex={1} gap={2} direction="column" padding={2}>
								<SearchField value={searchNetwork}
									placeholder="Search for a previously added network"
									onChange={onChangeSearchNetwork}
								/>

								<Stack gap={3} direction="column" pb={3}>
									<NetworkItem active="true">
										<CheckIcon fontSize="small" color="success" />

										<Stack className="chain_avatar_container">
											<img alt="" src={ethereumImg} />
										</Stack>

										<Typography variant="h5">
											Ethereum Mainnet
										</Typography>

										<HttpsIcon fontSize="small" color="disabled" />
									</NetworkItem>

									<NetworkItem>
										<CheckIcon fontSize="small" color="success" />

										<Stack className="chain_avatar_container">
											<img alt="" src={lineaImg} />
										</Stack>

										<Typography variant="h5">
											Linea Mainnet
										</Typography>

										<HttpsIcon fontSize="small" color="disabled" />
									</NetworkItem>
								</Stack>

								<Typography variant="h5">
									Test networks
								</Typography>

								<Stack gap={3} direction="column">
									<NetworkItem chainid={5}>
										<CheckIcon fontSize="small" color="success" />

										<Stack className="chain_avatar_container">
											<Typography variant="h6">G</Typography>
										</Stack>

										<Typography variant="h5">
											Goeli testnetwork
										</Typography>

										<HttpsIcon fontSize="small" color="disabled" />
									</NetworkItem>

									<NetworkItem chainid={11155111}>
										<CheckIcon fontSize="small" color="success" />

										<Stack className="chain_avatar_container">
											<Typography variant="h6">S</Typography>
										</Stack>

										<Typography variant="h5">
											Sepolia test network
										</Typography>

										<HttpsIcon fontSize="small" color="disabled" />
									</NetworkItem>

									<NetworkItem chainid={59140}>
										<CheckIcon fontSize="small" color="success" />

										<Stack className="chain_avatar_container">
											<Typography variant="h6">L</Typography>
										</Stack>

										<Typography variant="h5">
											Linea Goerli test network
										</Typography>

										<HttpsIcon fontSize="small" color="disabled" />
									</NetworkItem>
								</Stack>
							</Stack>

							<Divider orientation="vertical" flexItem />

							<Stack flex={1} gap={2} direction="column" padding={2}>
								<CustomTextFieldLabel disabled
									value="Linea goerli test network"
									onChange={() => { }}
									label="Network name"
								/>

								<CustomTextFieldLabel disabled
									value="https://linea-goerli.infura.io/v3/"
									onChange={() => { }}
									label="New RPC URL"
								/>

								<CustomTextFieldLabel disabled
									onChange={() => { }}
									label="Chain ID"
									value="59140"
								/>

								<Stack gap={1} direction="column">
									<Typography variant="h5" fontWeight={500}>
										Currency symbol
									</Typography>

									<Stack padding={1} sx={{ opacity: 0.5 }}>
										<Typography variant="h5">
											LineaETH
										</Typography>
									</Stack>
								</Stack>

								<CustomTextFieldLabel disabled
									value="https://goerli.lineascan.build"
									label="Block explorer URL (Optional)"
									onChange={() => { }}
								/>
							</Stack>
						</Stack>
					</Stack>
				</AddNetworkContainer>
			</Stack>
		</Layout>
	)
}

const AddNetwork = () => {
	const navigate = useNavigate();

	const onToNetworks = () => {
		navigate("/settings/network")
	}

	const onToManuallyNetworks = () => {
		navigate("/settings/addnetwork/manually")
	}

	return (
		<Layout>
			<Stack direction="column" alignItems="center">
				<AddNetworkContainer>
					<NetworkSettingHeader />

					<Stack gap={1} direction="column">
						<Breadcrumbs aria-label="breadcrumb">
							<Stack sx={{ cursor: "pointer" }} onClick={onToNetworks}>
								<Typography variant="h3" sx={{ opacity: 0.5 }}>Networks</Typography>
							</Stack>

							<Typography variant="h3">Add a network</Typography>
						</Breadcrumbs>

						<Stack gap={2} direction="column">
							<Divider />

							<Typography variant="h5">
								Add from a list of popular networks or add a network manually. Only interact with the entities you trust.
							</Typography>

							<Typography variant="h5" sx={{ opacity: 0.5 }}>
								Popular custom networks
							</Typography>

							<Stack gap={2} direction="column">
								<PopularNetworkItem>
									<img alt="" src={arbitrumImg} />
									<Typography variant="h5">Arbitrum One</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={avalancheImg} />
									<Typography variant="h5">Avalanche network C-Chain</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={bnbImg} />
									<Typography variant="h5">BNB Chain</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={baseImg} />
									<Typography variant="h5">Base Mainnet</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={celoImg} />
									<Typography variant="h5">Celo Mainnet</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={gnosisImg} />
									<Typography variant="h5">Gnosis</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={opImg} />
									<Typography variant="h5">Op Mainnet</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={polygonImg} />
									<Typography variant="h5">Polygon Mainnet</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>

								<PopularNetworkItem>
									<img alt="" src={zksyncImg} />
									<Typography variant="h5">zkSync Era Mainnet</Typography>

									<Stack flex={1} />
									<Typography variant="h6">Add</Typography>
								</PopularNetworkItem>
							</Stack>

							<Divider />

							<Stack direction="row">
								<PrimaryTypography variant="h5" onClick={onToManuallyNetworks}>
									Add a network manaually
								</PrimaryTypography>
							</Stack>
						</Stack>
					</Stack>
				</AddNetworkContainer>
			</Stack>
		</Layout>
	)
}

const AddNetworkManually = () => {
	const navigate = useNavigate();

	const onToNetworks = () => {
		navigate("/settings/network")
	}

	const onToAddNetworks = () => {
		navigate("/settings/addnetwork")
	}

	const onCancel = () => {
		navigate("/settings/network")
	}

	const onSave = () => {
		navigate("/settings/network")
	}

	return (
		<Layout>
			<Stack direction="column" alignItems="center">
				<AddNetworkContainer>
					<NetworkSettingHeader />

					<Stack gap={1} direction="column">
						<Breadcrumbs aria-label="breadcrumb">
							<Stack sx={{ cursor: "pointer" }} onClick={onToNetworks}>
								<Typography variant="h3" sx={{ opacity: 0.5 }}>Networks</Typography>
							</Stack>

							<Stack sx={{ cursor: "pointer" }} onClick={onToAddNetworks}>
								<Typography variant="h3" sx={{ opacity: 0.5 }}>Add a network</Typography>
							</Stack>

							<Typography variant="h3">Add a network manusally</Typography>
						</Breadcrumbs>

						<Stack gap={2} direction="column">
							<Divider />

							<Stack gap={2} direction="column" padding={2}>
								<CustomTextFieldLabel label="Network name" />
								<CustomTextFieldLabel label="New RPC URL" />
								<CustomTextFieldLabel label="Chain ID" />
								<CustomTextFieldLabel label="Currency symbol" />
								<CustomTextFieldLabel label="Block explorer URL (Optional)" />
							</Stack>

							<Stack gap={2} direction="row">
								<OutlineButton width={120} onClick={onCancel}>
									<Typography variant="h5">Cancel</Typography>
								</OutlineButton>

								<ActiveButton width={120} onClick={onSave}>
									<Typography variant="h5">Save</Typography>
								</ActiveButton>
							</Stack>
						</Stack>
					</Stack>
				</AddNetworkContainer>
			</Stack>
		</Layout>
	)
}

const AddNetworkContainer = styled(GlobalSpacing)(({ theme }) => ({
	gap: 30,
	display: "flex",
	flexDirection: "column",

	width: "100%",
	maxWidth: 1000,
	paddingTop: 20,
	paddingBottom: 20,

	h3: {
		fontWeight: 400,
	},

	[theme.breakpoints.down("sm")]: {
		gap: 20,
		paddingTop: 15,
		paddingBottom: 15,
	}
}))

const NetworkItem = styled(Stack)<{ active?: any, chainid?: any }>(({ theme, active = "", chainid = "" }) => ({
	gap: 10,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",

	".chain_avatar_container": {
		width: 25,
		height: 25,
		borderRadius: 50,
		backgroundColor: chainColors[chainid] || theme.palette.common.primaryBorder,

		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",

		h6: {
			color: theme.palette.common.white,
		},

		img: {
			width: "100%",
			height: "100%",
			borderRadius: 50,
		},
	},

	h5: {
		opacity: !!active ? 1 : 0.5,
		color: theme.palette.common.black,
	},

	'svg:nth-of-type(1)': {
		visibility: active ? "visible" : "hidden",
	}
}))

const PopularNetworkItem = styled(Stack)(({ theme }) => ({
	gap: 10,
	padding: 5,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",

	img: {
		width: 25,
		height: 25,
		borderRadius: 50
	},

	h5: {
		color: theme.palette.common.black,
	},

	h6: {
		cursor: "pointer",
		lineHeight: "1rem",
		color: theme.palette.common.primaryMain,
		userSelect: "none",
	}
}))

export { CurrentNetworks, AddNetwork, AddNetworkManually };