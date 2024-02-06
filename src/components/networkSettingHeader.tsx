import { useState } from "react";
import { Breadcrumbs, Divider, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from '@mui/icons-material/Close';
import HttpsIcon from '@mui/icons-material/Https';
import CheckIcon from '@mui/icons-material/Check';

import { Layout } from "./layout";
import { GlobalSpacing } from "./layout/common";
import { CustomTextFieldLabel, SearchField } from "./input/customTextField";
import { ActiveButton, OutlineButton } from "./button/customButton";
import { arbitrumImg, avalancheImg, baseImg, bnbImg, celoImg, ethereumImg, gnosisImg, lineaImg, opImg, polygonImg, zksyncImg } from "../assets/image";
import { useNavigate } from "react-router-dom";
import { PrimaryTypography } from "./typography";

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