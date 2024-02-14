// import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { InputAdornment, Stack, TextField, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';

interface SearchFieldProps {
	placeholder: string
	[key: string]: any
}

interface TextFieldProps {
	label: string
	[key: string]: any
	onChange: any
	type?: string
	value?: string | number
}

const SearchField = ({ placeholder, ...props }: SearchFieldProps) => {
	return (
		<CustomSearchField variant="outlined"
			placeholder={placeholder} {...props}
			InputProps={{
				startAdornment: (
					<InputAdornment position="start">
						<SearchIcon fontSize="small" />
					</InputAdornment>
				)
			}}
		/>
	)
}

const CustomTextFieldLabel = ({ label, type, value, onChange, ...props }: TextFieldProps) => {

	return (
		<TextFieldWrapper>
			<Typography variant="h5">
				{label}
			</Typography>
			{value ?
				<CustomTextField disabled={label === 'Token Decimal' ? Number(value) > 0 ? true : false : false} value={value || ''} type={type} onChange={(e) => onChange(e.target.value)} variant="outlined" {...props} />
				:
				<CustomTextField type={type} onChange={(e) => onChange(e.target.value)} variant="outlined" {...props} />
			}
		</TextFieldWrapper>
	)
}

const CustomSearchField = styled(TextField)({
	'.MuiInputBase-input': {
		padding: 8,
		paddingLeft: 0,
	}
})

const TextFieldWrapper = styled(Stack)(({ theme }) => ({
	gap: 10,
	display: "flex",
	flexDirection: "column",
	textAlign: "start",

	h5: {
		fontWeight: 500,
	},

	h6: {
		fontWeight: 400,
	}
}))

const CustomTextField = styled(TextField)({
	'.MuiInputBase-input': {
		padding: "12px 15px",
	}
})

export { CustomTextFieldLabel, CustomTextField, SearchField };