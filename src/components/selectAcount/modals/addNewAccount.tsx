import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography, TextField, Button } from "@mui/material"

import { useGlobalContext } from "../../../provider";
import { UseAccounts } from "../../../state/accounts";

interface AddNewAccountProps {
    close: any
    setModalType: any,
    setPrevModal: any
}

export const AddNewAccount = ({ close, setModalType, setPrevModal }: AddNewAccountProps) => {
    const [state, { dispatch }] = useGlobalContext();
    const { addInternalAccount } = UseAccounts();
    const [accountLength, setAccountLength] = useState<number>(0);
    const [accountName, setAccountName] = useState<string>('');

    useEffect(() => {
        setPrevModal('addAccount');
    }, [setPrevModal]);

    useEffect(() => {
        const length = state.accounts.filter((account: EncryptedAccount) => account.isImported === false).length;
        setAccountLength(length);
        setAccountName(`Account ${length + 1}`);
    }, [state.accounts]);

    const onPrivatePasswordChange = (value: string) => {
        dispatch({
            type: 'privatePassword',
            payload: value
        })
    }

    const handleCreateAccount = () => {
        let name = accountName;
        if (accountName === '') name = `Account ${accountLength + 1}`;
        addInternalAccount(name);
        close();
    }

    return (
        <NewAccountContainer>
            <Typography>Account name</Typography>
            <TextField
                hiddenLabel
                placeholder={`Account ${accountLength + 1}`}
                size="small"
                onChange={(e) => setAccountName(e.target.value)}
            />
            <Typography sx={{ marginTop: '10px' }}>Private Password</Typography>
            <TextField
                hiddenLabel
                size="small"
                type="password"
                onChange={(e) => onPrivatePasswordChange(e.target.value)}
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