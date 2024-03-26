import { useState } from "react";
import { Stack } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';

import { SearchField } from "./input/customTextField";
import { useNavigate } from "react-router-dom";

export const NetworkSettingHeader = () => {
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState<string>("");

    const onChangeValue = ({ target }: any) => {
        setSearchValue(target.value)
    }

    const onToDashboard = () => {
        navigate("/")
    }

    return (
        <Stack gap={1} direction="row" justifyContent="space-between" alignItems="center">
            <SearchField value={searchValue}
                onChange={onChangeValue}
                placeholder="Search"
                sx={{ width: 250 }}
            />

            <Stack sx={{ cursor: "pointer" }} onClick={onToDashboard}>
                <CloseIcon fontSize="small" />
            </Stack>
        </Stack>
    )
}