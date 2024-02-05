import { useEffect } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography, TextField, Button } from "@mui/material"

interface AddNewAccountProps {
    close: any
    setModalType: any,
    setPrevModal: any
}

export const AddNewAccount = ({ close, setModalType, setPrevModal }: AddNewAccountProps) => {
    const handleCreateAccount = () => {
        close();
    }

    useEffect(() => {
        setPrevModal('addAccount');
    }, [setPrevModal])
    return (
        <NewAccountContainer>
            <Typography>Account name</Typography>
            <TextField
                hiddenLabel
                placeholder="Account 2"
                size="small"
            />
            <ButtonGroup>
                <Button variant="outlined" onClick={() => setModalType('moreDetails')}>Cancel</Button>
                <Button variant="contained" onClick={handleCreateAccount}>Create</Button>
            </ButtonGroup>
        </NewAccountContainer>
    )
}

const NewAccountContainer = styled(Stack)(({ theme }) => ({
    padding: '0 20px',
    marginBottom: '15px',
    p: {
        fontWeight: '600'
    }
}))

const ButtonGroup = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    marginTop: '40px',
    justifyContent: 'space-between',
    button: {
        width: '47%',
        borderRadius: '50px',
        textTransform: 'none'
    }
}));