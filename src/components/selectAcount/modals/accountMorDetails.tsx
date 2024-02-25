import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Divider, Link, Stack, Typography } from "@mui/material";

import LaunchIcon from '@mui/icons-material/Launch';
import WidgetsIcon from '@mui/icons-material/Widgets';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RestoreFromTrashOutlinedIcon from '@mui/icons-material/RestoreFromTrashOutlined';

import { CustomMenu } from "../../menu/customMenu";
import { UseAccount } from "../../../state/account";

interface IAccountMoreDetails {
    address: string
    name: string
    onSelectAccountForDetail: any
    encryptedPrivateKey: string
}

export const AccountMoreDetails = ({ address, name, onSelectAccountForDetail, encryptedPrivateKey }: IAccountMoreDetails) => {
    const [menuEl, setMenuEl] = useState<null | HTMLElement>(null);
    const { selectedChain } = UseAccount();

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
                <SettingMenuItem onClick={() => onSelectAccountForDetail(address, name, encryptedPrivateKey)}>
                    <WidgetsIcon fontSize="small" />
                    <Typography variant="h5">Account details</Typography>
                </SettingMenuItem>

                <SettingMenuItem>
                    <LaunchIcon fontSize="small" />

                    <Link target="_blank" href={selectedChain?.explorerUrl + '/address/' + address} sx={{ textDecoration: 'none' }} >
                        <Typography variant="h5">View on explorer</Typography>
                        <Typography variant="h6">{selectedChain?.explorerUrl}</Typography>
                    </Link>
                </SettingMenuItem>

                <Divider />

                <SettingMenuItem>
                    <RestoreFromTrashOutlinedIcon fontSize="small" />
                    <Typography variant="h5">Hide account</Typography>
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