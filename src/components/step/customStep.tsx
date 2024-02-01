import { styled } from "@mui/material/styles";
import { Stack, StepConnector, StepIconProps, StepLabel, Typography, stepConnectorClasses, stepLabelClasses } from "@mui/material";

function CustomStepIcon(props: StepIconProps) {
	const { active, completed, className } = props;

	return (
		<CustomColorIconRoot className={className}
			active={active ? "true" : ""} completed={completed ? "true" : ""}
		>
			<Typography variant="h6">
				{props.icon}
			</Typography>
		</CustomColorIconRoot>
	);
}

const CustomStepConnector = styled(StepConnector)(({ theme }) => ({
	[`&.${stepConnectorClasses.alternativeLabel}`]: {
		top: 16,
		left: 'calc(-50% + 22px)',
		right: 'calc(50% + 22px)',
	},

	[`&.${stepConnectorClasses.active}`]: {
		[`& .${stepConnectorClasses.line}`]: {
			borderColor: theme.palette.common.primaryMain,
		},
	},

	[`&.${stepConnectorClasses.completed}`]: {
		[`& .${stepConnectorClasses.line}`]: {
			borderColor: theme.palette.common.primaryMain,
		},
	},

	[`& .${stepConnectorClasses.line}`]: {
		borderColor: theme.palette.common.disabledColor,
		borderTopWidth: 2,
		borderRadius: 2,
	},
}))

const CustomColorIconRoot = styled(Stack)<{ completed?: string; active?: string }>(({ theme, completed, active }) => ({
	zIndex: 1,
	width: 34,
	height: 34,
	display: 'flex',
	borderRadius: '50%',
	justifyContent: 'center',
	alignItems: 'center',
	cursor: "pointer",

	backgroundColor: theme.palette.common.mainBg,
	border: `2px solid ${(!!active || !!completed) ? theme.palette.common.primaryMain : theme.palette.common.disabledColor}`,

	h6: {
		color: (!!active || !!completed) ? theme.palette.common.primaryMain : theme.palette.common.disabledColor,
	},
}))

const CustomStepLabel = styled(StepLabel)(({ theme }) => ({
	[`.${stepLabelClasses.label}`]: {
		h6: {
			cursor: "pointer",
			color: theme.palette.common.disabledColor,
		},
	},

	[`.${stepLabelClasses.active}`]: {
		h6: {
			cursor: "pointer",
			color: theme.palette.common.primaryMain,
		}
	},

	[`.${stepLabelClasses.completed}`]: {
		h6: {
			cursor: "pointer",
			color: theme.palette.common.primaryMain,
		}
	},
}))

export { CustomStepConnector, CustomStepLabel, CustomStepIcon }