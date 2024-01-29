import { Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

const CustomPrimaryButton = styled(Stack)(({ theme }) => ({
	gap: 5,
	height: 48,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",

	cursor: "pointer",
	borderRadius: "50px",
	border: `1px solid ${theme.palette.common.primaryMain}`,

	"h4, h5, svg": {
		fontWeight: 500,
		color: theme.palette.common.primaryMain,
	},

	"&:hover": {
		backgroundColor: theme.palette.common.primaryMain,

		"h4, h5, svg": {
			color: theme.palette.common.white,
		},
	}
}))

export { CustomPrimaryButton };