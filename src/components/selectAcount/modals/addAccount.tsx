import { styled } from "@mui/material/styles";
import { Button, Stack, Typography } from "@mui/material";
/* Icons */
import AddIcon from '@mui/icons-material/Add';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { useEffect } from "react";

interface AddAccountProps {
    setModalType: any
    setPrevModal: any
}

export const AddAccount = ({ setModalType, setPrevModal }: AddAccountProps) => {

    useEffect(() => {
        setPrevModal('moreDetails');
    }, [setPrevModal])
    return (
        <AccountsContainer>
            <AddAccountList onClick={() => setModalType('addNewAccount')} >
                <AddIcon fontSize="small" />
                <Typography variant="body2">Add a new account</Typography>
            </AddAccountList>
            <AddAccountList onClick={() => setModalType('importAccount')} >
                <SaveAltIcon fontSize="small" />
                <Typography variant="body2">Import account</Typography>
            </AddAccountList>
        </AccountsContainer>
    )
}


const AccountsContainer = styled(Stack)(({ theme }) => ({
    gap: 15,
    display: "flex",
    flexDirection: "column",
    paddingBottom: 15,
    h5: {
        fontWeight: 400,
    }
}));

const AddAccountList = styled(Button)(({ theme }) => ({
    gap: 5,
    display: 'flex',
    justifyContent: 'left',
    color: '#0376c9',
    padding: '0 20px',
    margin: '7px 0',
    ":hover": {
        textDecoration: 'underline',
        background: 'transparent'
    },
    p: {
        color: '#0376c9',
        fontWeight: 600,
        textTransform: 'none'
    }
}))