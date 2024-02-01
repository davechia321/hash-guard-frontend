import React, { useState } from "react";
import { Modal, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from '@mui/icons-material/Close';
import { SearchField } from "../input/customTextField";

interface ModalProps {
	open: boolean
	onClose: any
	width?: number
	title: string
	searchLabel: string
	children: React.ReactNode
}

const CustomModal: React.FC<ModalProps> = ({ title, searchLabel, open, onClose, children, width = 400 }) => {
	const [searchValue, setSearchValue] = useState<string>("");

	const onChangeValue = ({ target }: any) => {
		setSearchValue(target.value)
	}

	return (
		<Modal open={open} onClose={onClose}
			aria-labelledby="modal-modal-title"
			aria-describedby="modal-modal-description"
		>
			<CustomModalContainer width={width}>
				<CustomModalHeader>
					<Typography variant="h4">
						{title}
					</Typography>

					<ModalCloseBun onClick={onClose}>
						<CloseIcon fontSize="small" />
					</ModalCloseBun>
				</CustomModalHeader>

				<CustomModalSearch>
					<SearchField value={searchValue}
						placeholder={searchLabel}
						onChange={onChangeValue}
					/>
				</CustomModalSearch>

				<CustomModalBody>
					{children}
				</CustomModalBody>
			</CustomModalContainer>
		</Modal>
	)
}

const CustomModalContainer = styled(Stack)<{ width: number }>(({ width, theme }) => ({
	top: '5%',
	left: '50%',
	position: 'absolute',
	transform: 'translate(-50%, 0%)',
	backgroundColor: theme.palette.common.mainBg,

	width: width,
	maxHeight: "90%",
	outline: "none",
	borderRadius: 8,
	boxShadow: `0 2px 40px 0 ${theme.palette.common.mainShadow}`,

	display: "flex",
	flexDirection: "column",

	[theme.breakpoints.down("sm")]: {
		top: 15, left: '50%',
		transform: 'translate(-50%, 0%)',
		maxHeight: 'calc(100% - 30px)',
		maxWidth: 'calc(100% - 30px)',
	}
}))

const CustomModalHeader = styled(Stack)({
	position: "relative",
	textAlign: "center",
	padding: 20,

	h4: {
		fontWeight: 800,
	}
})

const ModalCloseBun = styled(Stack)({
	right: 20,
	position: "absolute",
	cursor: "pointer",
})

const CustomModalSearch = styled(Stack)({
	padding: 15,
	paddingTop: 0,
})

const CustomModalBody = styled(Stack)({
	flex: 1,
	display: "flex",
	flexDirection: "column",
	overflowY: "auto",
})

export { CustomModal };