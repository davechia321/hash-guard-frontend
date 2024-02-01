import { Checkbox, checkboxClasses } from "@mui/material";
import { styled } from "@mui/material/styles";

const CustomCheckbox = styled(Checkbox)({
	[`&.${checkboxClasses.root}`]: {
		padding: "0px !important",
	}
})

export { CustomCheckbox };