import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';

interface SearchFieldProps {
	placeholder: string
	[key: string]: any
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

const CustomSearchField = styled(TextField)({
	'.MuiInputBase-input': {
		padding: 8,
		paddingLeft: 0,
	}
})

export { SearchField };