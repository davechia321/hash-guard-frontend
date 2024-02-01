import React from "react";
import { Menu, Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

interface CustomMenuProps {
	open: boolean
	anchorEl: any
	onClose: any
	children: React.ReactNode
}

const CustomMenu = ({ open, anchorEl, onClose, children }: CustomMenuProps) => {
	return (
		<CustomMenuWrapper open={open}
			anchorEl={anchorEl} onClose={onClose}
			transformOrigin={{ horizontal: 'right', vertical: 'top' }}
			anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
		>
			<CustomMenuContainer>
				{children}
			</CustomMenuContainer>
		</CustomMenuWrapper>
	)
}

const CustomMenuWrapper = styled(Menu)(({ theme }) => ({
	'.MuiPaper-root': {
		marginTop: 15,
		overflow: 'visible',
		filter: `drop-shadow(${theme.palette.common.mainShadow} 0px 2px 8px)`,
		boxShadow: `0 2px 8px 0 ${theme.palette.common.mainShadow}`,

		'&::before': {
			content: '""',
			display: 'block',
			position: 'absolute',

			top: 0,
			right: 15,
			width: 10,
			height: 10,

			zIndex: 0,
			backgroundColor: theme.palette.common.mainBg,
			transform: 'translateY(-50%) rotate(45deg)',
		},

		'.MuiList-root': {
			padding: "unset",
		}
	}
}))


const CustomMenuContainer = styled(Stack)({
	gap: 2,
	minWidth: 225,
	display: "flex",
	flexDirection: "column",
})

export { CustomMenu };