import { Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

const ComponentWrapper = styled(Stack)({
	width: "100%",
	minHeight: "100vh",

	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	justifyContent: "center",
})

const ComponentContainer = styled(Stack)(({ theme }) => ({
	gap: 25,
	width: "100%",
	maxWidth: 650,
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	textAlign: "center",

	borderRadius: 25,
	padding: "45px 30px",
	border: `1px solid ${theme.palette.common.primaryBorder}`,

	img: {
		maxWidth: "100%",
	},

	a: {
		textDecoration: "none",
		color: theme.palette.common.primaryMain,
	},

	[theme.breakpoints.down("md")]: {
		gap: 20,
		borderRadius: 15,
		padding: "30px 20px",

		flex: 1,
		maxWidth: "100%",
		justifyContent: "space-evenly",
	},
}))

export { ComponentWrapper, ComponentContainer }