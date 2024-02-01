import React from "react";
import { styled } from "@mui/material/styles";
import { Stack } from "@mui/material";

const ScrollWrapper = ({ className, children, ...props }: any) => {
	return (
		<ScrollContainer>
			<Stack className={`scrollContainer ${className}`} {...props}>
				{children}
			</Stack>
		</ScrollContainer>
	)
}

const GlobalSpacing = styled(Stack)(({ theme }) => ({
	padding: "0px 25px",

	[theme.breakpoints.down("md")]: {
		padding: "0px 20px"
	},

	[theme.breakpoints.down("sm")]: {
		padding: "0px 15px"
	}
}))

const ScrollContainer = styled('div')({
	flex: 1,
	display: 'flex',
	flexDirection: 'column',
	position: 'relative',

	'.scrollContainer': {
		width: '100%',
		height: '100%',
		position: 'absolute',
		display: 'flex',
		flexDirection: 'column',
		overflowX: 'hidden',
		overflowY: 'auto',
	},
})

export { GlobalSpacing, ScrollWrapper };