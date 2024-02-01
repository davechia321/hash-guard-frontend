import React from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Divider, Stack, Typography } from "@mui/material";

import LockIcon from '@mui/icons-material/Lock';
import LaunchIcon from '@mui/icons-material/Launch';
import WidgetsIcon from '@mui/icons-material/Widgets';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import SettingsIcon from '@mui/icons-material/Settings';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';

import { CustomMenu } from "./menu/customMenu";

const SettingMenu = () => {
	const [menuEl, setMenuEl] = useState<null | HTMLElement>(null);

	const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
		setMenuEl(event.currentTarget);
	}

	const handleClose = () => {
		setMenuEl(null)
	}

	return (
		<SettingMenuWrapper>
			<SettingMenuContainer onClick={handleOpen}>
				<MoreVertIcon fontSize="small" />
			</SettingMenuContainer>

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
					<OnlinePredictionIcon fontSize="small" />
					<Typography variant="h5">Connected sites</Typography>
				</SettingMenuItem>

				<SettingMenuItem>
					<CloudSyncIcon fontSize="small" />
					<Typography variant="h5">Snaps</Typography>
				</SettingMenuItem>

				<SettingMenuItem>
					<LiveHelpIcon fontSize="small" />
					<Typography variant="h5">Support</Typography>
				</SettingMenuItem>

				<SettingMenuItem>
					<SettingsIcon fontSize="small" />
					<Typography variant="h5">Settings</Typography>
				</SettingMenuItem>

				<SettingMenuItem>
					<LockIcon fontSize="small" />
					<Typography variant="h5">Lock MetaMask</Typography>
				</SettingMenuItem>
			</CustomMenu>
		</SettingMenuWrapper>
	)
}

const SettingMenuWrapper = styled(Stack)({
	display: "flex",
	flexDirection: "column",
})

const SettingMenuContainer = styled(Stack)({
	display: "flex",
	flexDirection: "column",
	cursor: "pointer",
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

export { SettingMenu };