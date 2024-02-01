import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Switch, Typography } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { CustomModal } from "./modal/customModal";
import { CustomPrimaryButton } from "./button/customButton";
import { arbitrumImg, ethereumImg, lineaImg, polygonImg } from "../assets/image";
import { useNavigate } from "react-router-dom";

const chainsList = [
	{
		chainId: 1,
		symbol: ethereumImg,
		name: "Ethereum Mainnet",
	}, {
		chainId: 2,
		symbol: lineaImg,
		name: "Linea Mainnet",
	}, {
		chainId: 3,
		symbol: polygonImg,
		name: "Polygon Mainnet",
	}, {
		chainId: 4,
		symbol: "",
		name: "Mumbai",
	}, {
		chainId: 5,
		symbol: arbitrumImg,
		name: "Arbitrum LlamaNodes",
	}
]

const testChainsList = [
	{
		chainId: 6,
		symbol: ethereumImg,
		name: "Ethereum Testnet",
	}, {
		chainId: 7,
		symbol: polygonImg,
		name: "Polygon Testnet",
	}, {
		chainId: 8,
		symbol: arbitrumImg,
		name: "Goerli",
	}
]

const SelectChain = () => {
	const navigate = useNavigate();
	const [activeChain, setActiveChain] = useState<number>(1);
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [showTest, setShowTest] = useState<boolean>(false);

	const handleOpen = () => setOpenMenu(true);
	const handleClose = () => setOpenMenu(false);

	const onToAddNetwork = () => {
		navigate("/settings/network")
	}

	return (
		<SelectChainWrapper>
			<SelectChainContainer onClick={handleOpen}>
				<Typography variant="h5">M</Typography>
				<Typography variant="h5">Mumbai</Typography>
				<KeyboardArrowDownIcon fontSize="small" />
			</SelectChainContainer>

			<CustomModal title="Select a network"
				open={openMenu} onClose={handleClose}
				searchLabel="Search"
			>
				<ChainsContainer>
					<Stack gap={0.1} direction="column">
						{chainsList.map((chain, key: number) => (
							<ChainItem key={key}
								onClick={() => { setActiveChain(chain.chainId) }}
								active={activeChain === chain.chainId ? "active" : ""}
							>
								{chain.symbol && (
									<img alt="" src={chain.symbol} />
								)}

								{!chain.symbol && (
									<Stack className="chain-symbol">
										<Typography variant="h4">{chain.name.slice(0, 1)}</Typography>
									</Stack>
								)}

								<Typography variant="h4">{chain.name}</Typography>
							</ChainItem>
						))}
					</Stack>

					<Stack paddingX="15px">
						<Stack direction="row" justifyContent="space-between" alignItems="center">
							<Typography variant="h4">Show test networks</Typography>
							<Switch checked={showTest}
								inputProps={{ 'aria-label': 'Size switch demo' }}
								onChange={({ target }: any) => { setShowTest(target.checked) }}
							/>
						</Stack>
					</Stack>

					{showTest && (
						<Stack gap={0.1} direction="column">
							{testChainsList.map((chain, key: number) => (
								<ChainItem key={key}
									onClick={() => { setActiveChain(chain.chainId) }}
									active={activeChain === chain.chainId ? "active" : ""}
								>
									{chain.symbol && (
										<img alt="" src={chain.symbol} />
									)}

									{!chain.symbol && (
										<Stack className="chain-symbol">
											<Typography variant="h4">{chain.name.slice(0, 1)}</Typography>
										</Stack>
									)}

									<Typography variant="h4">{chain.name}</Typography>
								</ChainItem>
							))}
						</Stack>
					)}

					<Stack paddingX="15px">
						<CustomPrimaryButton onClick={onToAddNetwork}>
							<Typography variant="h4">Add network</Typography>
						</CustomPrimaryButton>
					</Stack>
				</ChainsContainer>
			</CustomModal>
		</SelectChainWrapper>
	)
}

const SelectChainWrapper = styled(Stack)({
	display: "flex",
	flexDirection: "column",
})

const SelectChainContainer = styled(Stack)(({ theme }) => ({
	maxWidth: 250,
	borderRadius: 15,
	padding: "3px 10px",
	cursor: "pointer",

	gap: 5,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",

	backgroundColor: theme.palette.common.primaryDark,
}))

const ChainsContainer = styled(Stack)(({ theme }) => ({
	gap: 15,
	display: "flex",
	flexDirection: "column",
	paddingBottom: 15,
}))

const ChainItem = styled(Stack)<{ active: string }>(({ theme, active }) => ({
	gap: 10,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	position: "relative",

	padding: "15px 20px",
	cursor: "pointer",
	backgroundColor: !!active ? theme.palette.common.primaryLight : undefined,

	'&:hover': {
		backgroundColor: !active ? theme.palette.common.primaryDark : undefined,
	},

	'&::after': {
		width: 4,
		top: 5, left: 5,
		position: "absolute",
		height: 'calc(100% - 10px)',
		content: !!active ? `""` : undefined,
		backgroundColor: theme.palette.common.primaryMain,
		borderRadius: 10,
	},

	".chain-symbol, img": {
		width: 35,
		height: 35,
		borderRadius: 50,
	},

	'.chain-symbol': {
		backgroundColor: theme.palette.common.mainShadow,
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
	}
}))

export { SelectChain };