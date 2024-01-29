import React from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Divider, Stack, Typography } from "@mui/material";
import Jazzicon from "react-jazzicon/dist/Jazzicon";

import AddIcon from '@mui/icons-material/Add';
import LaunchIcon from '@mui/icons-material/Launch';
import WidgetsIcon from '@mui/icons-material/Widgets';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import RestoreFromTrashOutlinedIcon from '@mui/icons-material/RestoreFromTrashOutlined';

import { getSeed, textEllipsis } from "../utils";
import { CustomPrimaryButton } from "./button/customButton";
import { CustomModal } from "./modal/customModal";
import { CustomMenu } from "./menu/customMenu";

const accountsList = [
	{
		name: "Account-1",
		address: "0xBb44da3DAeC07F8dB42DeCB76bCBa0900A1C7d50",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-2",
		address: "0xf72FB5f2728C3B63a35c98c4A01417cc82D3983B",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-3",
		address: "0xF79a17Ab4857Bd6D64d3309AC6dF4Cf522B7bF45",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-4",
		address: "0x4b082a63C0aDF2b6F903e456fA9eF3cDda4a9E73",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-5",
		address: "0x5Afb7c8a84e4941DeAdD1c474cE036ABc740cE9e",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-6",
		address: "0xDe453633Ef31F117598B684277c31966d1ef8b54",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-7",
		address: "0xFb88C22E4D6D49441eE6FeE8c4D39C0654051224",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	}, {
		name: "Account-8",
		address: "0xEA6f766751A0715f4f9D1c82c2d0F99492413354",
		balanceUSD: "$0.00USD",
		balance: "0 MATIC",
	},
]

const SelectAccount = () => {
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [activeAddr, setActiveAddr] = useState<string>(accountsList[0].address);

	const handleOpen = () => setOpenMenu(true);
	const handleClose = () => setOpenMenu(false);

	return (
		<SelectAccountWrapper>
			<SelectAccountContainer onClick={handleOpen}>
				<Jazzicon diameter={25} seed={getSeed(activeAddr)} />
				<Typography variant="h4">Account</Typography>
				<KeyboardArrowDownIcon fontSize="small" />
			</SelectAccountContainer>

			<CustomModal title="Select an account"
				open={openMenu} onClose={handleClose}
				searchLabel="Search accounts"
			>
				<AccountsContainer>
					<Stack gap={0.1} direction="column">
						{accountsList.map((account, key: number) => (
							<AccountItem key={key}
								onClick={() => { setActiveAddr(account.address) }}
								active={activeAddr === account.address ? "active" : ""}
							>
								<Jazzicon diameter={25} seed={getSeed(account.address)} />

								<Stack gap={0.5} direction="column">
									<Typography variant="h4">{account.name}</Typography>
									<Typography variant="h5">{textEllipsis(account.address, 7)}</Typography>
								</Stack>

								<Stack flex={1} gap={0.5} direction="column" justifyContent="space-between" textAlign="right">
									<Typography variant="h5">{account.balance}</Typography>
									<Typography variant="h5">{account.balanceUSD}</Typography>
								</Stack>

								<AccountMoreDetails />
							</AccountItem>
						))}
					</Stack>

					<Stack paddingX="15px">
						<CustomPrimaryButton>
							<AddIcon fontSize="small" />
							<Typography variant="h5">
								Add account or hardware wallet
							</Typography>
						</CustomPrimaryButton>
					</Stack>
				</AccountsContainer>
			</CustomModal>
		</SelectAccountWrapper>
	)
}

const AccountMoreDetails = () => {
	const [menuEl, setMenuEl] = useState<null | HTMLElement>(null);

	const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
		setMenuEl(event.currentTarget);
	}

	const handleClose = () => {
		setMenuEl(null)
	}

	return (
		<Stack direction="column">
			<AccountSettingButton onClick={handleOpen}>
				<MoreVertIcon fontSize="small" />
			</AccountSettingButton>

			<CustomMenu open={Boolean(menuEl)}
				anchorEl={menuEl} onClose={handleClose}
			>
				<SettingMenuItem>
					<WidgetsIcon fontSize="small" />
					<Typography variant="h5">Account details</Typography>
				</SettingMenuItem>

				<SettingMenuItem>
					<LaunchIcon fontSize="small" />

					<Stack direction="column">
						<Typography variant="h5">View on explorer</Typography>
						<Typography variant="h6">polygonscan.com</Typography>
					</Stack>
				</SettingMenuItem>

				<Divider />

				<SettingMenuItem>
					<RestoreFromTrashOutlinedIcon fontSize="small" />
					<Typography variant="h5">Remove account</Typography>
				</SettingMenuItem>
			</CustomMenu>
		</Stack>
	)
}

const SelectAccountWrapper = styled(Stack)({
	display: "flex",
	flexDirection: "column",
})

const SelectAccountContainer = styled(Stack)(({ theme }) => ({
	gap: 5,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	cursor: "pointer",

	h4: {
		fontWeight: 600,
		lineHeight: "1rem",
	}
}))

const AccountsContainer = styled(Stack)(({ theme }) => ({
	gap: 15,
	display: "flex",
	flexDirection: "column",
	paddingBottom: 15,

	h5: {
		fontWeight: 400,
	}
}))

const AccountItem = styled(Stack)<{ active: string }>(({ theme, active }) => ({
	gap: 10,
	display: "flex",
	flexDirection: "row",
	// alignItems: "center",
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
}))

const AccountSettingButton = styled(Stack)({
	display: "flex",
	flexDirection: "column",
})

const SettingMenuItem = styled(Stack)(({ theme }) => ({
	gap: 8,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	padding: "14px 15px",
	cursor: "pointer",

	"&:hover": {
		backgroundColor: theme.palette.common.primaryDark,
	}
}))

export { SelectAccount };