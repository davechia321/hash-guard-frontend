import { useState } from "react";
import { Button, Stack, styled, TextField, Typography } from "@mui/material"
import Jazzicon from "react-jazzicon/dist/Jazzicon";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import WarningIcon from '@mui/icons-material/Warning';

import { getSeed } from "../../../utils";
import { KeyManager } from "../../../utils/keyManager";

interface IShowPrivateKey {
    address: string
    name: string
    encryptedPrivateKey: string
    close: any
}

export const ShowprivateKey = ({ address, name, encryptedPrivateKey, close }: IShowPrivateKey) => {
    const [copied, setCopied] = useState(false);
    const [copiedPrivateKey, setCopiedPrivateKey] = useState(false);
    const [password, setPassword] = useState('');
    const [privateKey, setPrivateKey] = useState('');

    const onCopyAddress = () => {
        navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 2000);
    }

    const onCopyPrivateKey = () => {
        navigator.clipboard.writeText(privateKey);
        setCopiedPrivateKey(true);
        setTimeout(() => {
            setCopiedPrivateKey(false);
        }, 2000);
    }

    const getPrivateKey = () => {
        if (password.length !== 0) {
            const decryptedKey = KeyManager.decryptData(encryptedPrivateKey, password);
            setPrivateKey(decryptedKey);

        }
    }

    return (
        <Stack justifyContent='center' alignItems='center' padding='0 20px 20px' width='100%' >
            <Stack justifyContent='center' alignItems='center' >
                <Jazzicon diameter={40} seed={getSeed(address)}></Jazzicon>
                <Typography padding='15px 0' variant="h3" fontWeight={600} >{name}</Typography>
                <AddressText>
                    <Typography color='#0376c9' variant="h5">{address.slice(0, 7) + "..." + address.slice(-5)}</Typography>
                    <Button sx={{ minWidth: '33px' }} onClick={onCopyAddress} >
                        {copied ? <DoneAllIcon fontSize="inherit" /> : <ContentCopyIcon fontSize="inherit" />}
                    </Button>
                </AddressText>
            </Stack>
            {privateKey.length === 0 ?
                <Stack width='100%' paddingTop='30px'>
                    <Typography fontWeight={600} >Enter your password</Typography>
                    <PasswordField placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
                </Stack> :
                <Stack marginTop='35px' width='100%'>
                    <Typography >Private key for {name}</Typography>
                    <PrivateKeyBox>
                        <Typography variant="h5">{privateKey}</Typography>
                        <Button sx={{ minWidth: '40px' }} onClick={onCopyPrivateKey} >
                            {copiedPrivateKey ? <DoneAllIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                        </Button>
                    </PrivateKeyBox>
                </Stack>
            }
            <WarningBox>
                <WarningIcon color="error" />
                <Stack>
                    <Typography >Warning: Never disclose this key.</Typography>
                    <Typography>Anyone with your private keys can steal any assets held in your account.</Typography>
                </Stack>
            </WarningBox>
            {
                privateKey.length === 0 ?
                    <ButtonGroup >
                        <Button variant="outlined">Cancel</Button>
                        <Button variant="contained" disabled={password.length === 0} onClick={getPrivateKey} >Confirm</Button>
                    </ButtonGroup> :
                    <Button variant="contained" sx={{ marginTop: '35px', width: '100%', borderRadius: '20px' }} onClick={close} >Done</Button>
            }
        </Stack>
    )
}

const AddressText = styled(Stack)(({
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#e6f2fa',
    padding: '5px 10px',
    borderRadius: '30px'
}));

const PasswordField = styled(TextField)(({
    div: {
        input: {
            padding: '10px!important'
        }
    }
}));

const WarningBox = styled(Stack)(({
    borderLeft: '4px solid #d73847',
    background: '#d7384719',
    padding: '12px',
    paddingLeft: '8px',
    flexDirection: 'row',
    gap: '8px',
    marginTop: '25px',
    borderRadius: '5px'
}));

const ButtonGroup = styled(Stack)(({ }) => ({
    flexDirection: 'row',
    width: '100%',
    marginTop: '35px',
    justifyContent: 'space-between',
    button: {
        width: '47%',
        borderRadius: '50px',
        textTransform: 'none',
    }
}));

const PrivateKeyBox = styled(Stack)(({ }) => ({
    flexDirection: 'row',
    padding: '16px',
    gap: '16px',
    border: '1px solid black',
    borderRadius: '4px',
    h5: {
        wordBreak: 'break-word'
    }
}))