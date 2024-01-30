import { Stack } from "@mui/material";
import { styled } from "@mui/material/styles";

const CustomPrimaryButton = styled(Stack)(({ theme }) => ({
	gap: 5,
	height: 48,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",
	userSelect: "none",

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

const ActiveButton = styled(Stack)<{ disabled?: any }>(({ theme, disabled }) => ({
	gap: 5,
	height: 48,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",
	userSelect: "none",

	cursor: "pointer",
	padding: "0px 20px",
	borderRadius: "50px",
	opacity: disabled ? 0.5 : 1,
	border: `1px solid ${disabled ? undefined : theme.palette.common.primaryMain}`,
	backgroundColor: disabled ? theme.palette.common.primaryLight : theme.palette.common.primaryMain,

	"h4, h5, svg": {
		fontWeight: 500,
		color: theme.palette.common.white,
	},

	"&:hover": {
		boxShadow: `0 2px 8px 0 ${!disabled ? theme.palette.common.primaryLight : undefined}`,
	}
}))

const OutlineButton = styled(Stack)<{ disabled?: any }>(({ theme, disabled }) => ({
	gap: 5,
	height: 48,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",
	userSelect: "none",

	cursor: "pointer",
	padding: "0px 20px",
	borderRadius: "50px",
	opacity: disabled ? 0.5 : 1,
	border: `1px solid ${disabled ? theme.palette.common.primaryLight : theme.palette.common.primaryMain}`,

	"h4, h5, svg": {
		fontWeight: 500,
		color: disabled ? theme.palette.common.primaryLight : theme.palette.common.primaryMain,
	},

	"&:hover": {
		boxShadow: `0 2px 8px 0 ${!disabled ? theme.palette.common.primaryLight : undefined}`,
	}
}))

export { CustomPrimaryButton, ActiveButton, OutlineButton };