import React, { useState } from "react";
import { Stack, Typography, styled } from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
interface IFileSelectorType {
	setEncryptedData: any
}

const FileSelector = ({ setEncryptedData }: IFileSelectorType) => {

	const [fileInfo, setFileInfo] = useState<File>();

	const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
	}

	const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
		const file = e.dataTransfer.files[0];
		if (!file) return;
		readFile(file);
	}

	const readFile = (file: File) => {
		const reader = new FileReader();
		reader.onload = () => {
			const fileContent = reader.result as string;
			setFileInfo(file);
			setEncryptedData(JSON.parse(fileContent));
			// Do something with the file content, like displaying it in the UI
		};
		reader.readAsText(file);
	}

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		readFile(file);
	}

	return (
		<FileSelectorWrapper onDragOver={handleDragOver} onDrop={handleDrop}>
			<input type="file" onChange={handleFileChange} />

			<CloudUploadIcon fontSize="large" />
			{fileInfo ?
				<Typography variant="h2">
					{fileInfo.name}
				</Typography>
				:
				<>
					<Typography variant="h2">
						Drag & drop any file here
					</Typography>

					<Typography variant="h5">
						Or <Typography variant="h5" component="span">browse file</Typography> from device
					</Typography>
				</>
			}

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