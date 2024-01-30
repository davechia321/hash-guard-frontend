import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const PrimaryTypography = styled(Typography)(({ theme }) => ({
	color: theme.palette.common.primaryMain,
	cursor: "pointer",
}))

export { PrimaryTypography };