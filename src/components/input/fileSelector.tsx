import React from "react";
import { Stack, Typography, styled } from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const FileSelector = () => {
	return (
		<FileSelectorWrapper>
			<input type="file" />

			<CloudUploadIcon fontSize="large" />

			<Typography variant="h2">
				Drag & drop any file here
			</Typography>

			<Typography variant="h5">
				Or <Typography variant="h5" component="span">browse file</Typography> from device
			</Typography>
		</FileSelectorWrapper>
	)
}

const FileSelectorWrapper = styled(Stack)(({ theme }) => ({
	position: 'relative',

	gap: 10,
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	alignItems: "center",

	padding: 35,
	borderRadius: 25,
	border: `1px dashed ${theme.palette.common.primaryMain}`,

	"span, svg": {
		color: theme.palette.common.primaryMain,
	},

	input: {
		zIndex: 1,
		width: "100%",
		height: "100%",
		borderRadius: 25,
		position: "absolute",
		cursor: "pointer",
		opacity: 0,
	},

	[theme.breakpoints.down("sm")]: {
		padding: 20,
	},
}))

export { FileSelector };