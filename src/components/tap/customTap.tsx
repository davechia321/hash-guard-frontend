import { styled } from "@mui/material/styles";
import { Box, Stack } from "@mui/material";

interface TabPanelProps {
	index: number;
	value: number;
	children?: React.ReactNode;
}

const CustomTabPanel = (props: TabPanelProps) => {
	const { children, value, index } = props;

	return (
		<CustomTabPanelWrapper disabled={value !== index}>
			{children}
		</CustomTabPanelWrapper>
	)
}

const CustomTabPanelWrapper = styled(Stack)<{ disabled?: any }>(({ disabled = "" }) => ({
	display: disabled ? "none" : "flex",
	flexDirection: "column",
}))

export { CustomTabPanel };