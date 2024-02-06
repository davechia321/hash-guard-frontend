import { useState } from "react"
import { Typography, Stack, styled, Button } from "@mui/material"

import { AddNetworkModal } from "./addNetworkModal";

export const Network = ({ Chain }: { Chain: Chain }) => {
    const [addModal, setAddModal] = useState<boolean>(false);

    const handleOpen = () => setAddModal(true);
    const handleClose = () => setAddModal(false);
    return (
        <PopularNetworkItem>
            <img alt={Chain.networkName} src={'../' + Chain.img} />
            <Typography variant="h5">{Chain.networkName}</Typography>

            <Stack flex={1} />
            <AddButton onClick={handleOpen}>
                <Typography variant="h6">Add</Typography>
            </AddButton>
            {addModal &&
                <AddNetworkModal open={addModal} close={handleClose} Chain={Chain} />
            }
        </PopularNetworkItem>
    )
}


const PopularNetworkItem = styled(Stack)(({ theme }) => ({
    gap: 10,
    padding: 5,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    cursor: 'pointer',

    img: {
        width: 25,
        height: 25,
        borderRadius: 50
    },

    h5: {
        color: theme.palette.common.black,
    },

    h6: {
        cursor: "pointer",
        lineHeight: "1rem",
        color: theme.palette.common.primaryMain,
        userSelect: "none",
    }
}))

const AddButton = styled(Button)(({ theme }) => ({
    textTransform: 'none'
}))