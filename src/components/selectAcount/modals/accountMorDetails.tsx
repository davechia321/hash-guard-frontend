import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Divider, Stack, Typography } from "@mui/material";

import LaunchIcon from '@mui/icons-material/Launch';
import WidgetsIcon from '@mui/icons-material/Widgets';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RestoreFromTrashOutlinedIcon from '@mui/icons-material/RestoreFromTrashOutlined';

import { CustomMenu } from "../../menu/customMenu";

export const AccountMoreDetails = () => {
    const [menuEl, setMenuEl] = useState<null | HTMLElement>(null);

    const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
        setMenuEl(event.currentTarget);
    }

    const handleClose = () => {
        setMenuEl(null)
    }

    return (
        <Stack direction="column">
            <AccountSettingButton onClick={handleOpen}>
                <MoreVertIcon fontSize="small" />
            </AccountSettingButton>

            <CustomMenu open={Boolean(menuEl)}
                anchorEl={menuEl} onClose={handleClose}
            >
                <SettingMenuItem>
                    <WidgetsIcon fontSize="small" />
                    <Typography variant="h5">Account details</Typography>
                </SettingMenuItem>

                <SettingMenuItem>
                    <LaunchIcon fontSize="small" />

                    <Stack direction="column">
                        <Typography variant="h5">View on explorer</Typography>
                        <Typography variant="h6">polygonscan.com</Typography>
                    </Stack>
                </SettingMenuItem>

                <Divider />

                <SettingMenuItem>
                    <RestoreFromTrashOutlinedIcon fontSize="small" />
                    <Typography variant="h5">Remove account</Typography>
                </SettingMenuItem>
            </CustomMenu>
        </Stack>
    )
}

const AccountSettingButton = styled(Stack)({
    display: "flex",
    flexDirection: "column",
})

const SettingMenuItem = styled(Stack)(({ theme }) => ({
    gap: 8,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "14px 15px",
    cursor: "pointer",

    "&:hover": {
        backgroundColor: theme.palette.common.primaryDark,
    }
}))