import { useEffect, useState } from "react"
import { ethers } from "ethers";

import { styled, Button, Stack, Typography, TextField } from "@mui/material";

import { useGlobalContext } from "../../../provider";
import { UseAccounts } from "../../../state/accounts";
interface ImportAccountProps {
    setPrevModal: any
    setModalType: any
    close: any
}

export const ImportAccount = ({ setPrevModal, setModalType, close }: ImportAccountProps) => {
    const [state, { dispatch }] = useGlobalContext();
    const { addAccountFromPrivateKey } = UseAccounts();
    const [privateKeyState, setPrivateKeyState] = useState<boolean>(false);
    const [privateKey, setPrivateKey] = useState<string>('');
    const [accountName, setAccountName] = useState('');
    const isValidPrivateKey = (privateKey: string) => {
        try {
            setPrivateKey(privateKey);
            const wallet = new ethers.Wallet(privateKey);
            const address = wallet.address;
            setPrivateKeyState(ethers.utils.isAddress(address));
        } catch (error) {
            setPrivateKeyState(false);
        }
    }

    const onImportAccount = () => {
        try {
            if (privateKeyState && accountName !== '') {
                addAccountFromPrivateKey(accountName, privateKey);
                close();
            }
        } catch (error) {
            console.log(error);
        }
    }

    const onChangePrivatePassword = (password: string) => {
        dispatch({
            type: 'privatePassword',
            payload: password
        })
    }

    useEffect(() => {
        setPrevModal('addAccount');
    }, [setPrevModal])
    return (
        <NewAccountContainer>
            <Typography>Account name:</Typography>
            <TextField
                hiddenLabel
                size="small"
                onChange={(e) => setAccountName(e.target.value)}
            />
            <Typography>Private password:</Typography>
            <TextField
                hiddenLabel
                size="small"
                type="password"
                onChange={(e) => onChangePrivatePassword(e.target.value)}
            />
            <Typography>Enter your private key string here:</Typography>
            <TextField
                hiddenLabel
                size="small"
                onChange={(e) => isValidPrivateKey(e.target.value)}
            />
            <ButtonGroup>
                <Button variant="outlined" onClick={() => setModalType('moreDetails')}>Cancel</Button>
                <Button variant="contained" onClick={onImportAccount} disabled={!privateKeyState}>Import</Button>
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
}));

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