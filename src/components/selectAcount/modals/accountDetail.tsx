import { useEffect, useState } from "react";
import { Button, Stack, TextField, Typography, styled } from "@mui/material";
import Jazzicon from "react-jazzicon/dist/Jazzicon";
import EditIcon from '@mui/icons-material/Edit';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import CheckIcon from '@mui/icons-material/Check';
import QRCode from "react-qr-code";

import { getSeed } from "../../../utils";
import { UseAccount } from "../../../state/account";

interface IAccountDetail {
    address: string,
    name: string,
    setPrevModal: any
    setModalType: any
}

export const AccountDetail = ({ address, name, setPrevModal, setModalType }: IAccountDetail) => {
    const { changeAccountName } = UseAccount();
    const [copied, setCopied] = useState(false);
    const [edit, setEdit] = useState(false);
    const [value, setValue] = useState(name);

    useEffect(() => {
        setPrevModal('accountDetail');
    }, [setPrevModal]);

    const onCopyAddress = () => {
        navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 2000);
    }

    const onChangeAccountName = () => {
        changeAccountName(value, address);
        setEdit(false);
    }

    return (
        <Stack justifyContent='center' alignItems='center' padding='0 20px 20px' >
            <Stack justifyContent='center' alignItems='center'>
                <Jazzicon diameter={40} seed={getSeed(address)}></Jazzicon>
                {!edit ?
                    <Stack direction='row' alignItems='center' justifyContent="center" padding={'5px 0 30px'}>
                        <Typography variant="h3" fontWeight={600} >{value}</Typography>
                        <Button sx={{ minWidth: '33px' }} onClick={() => { setEdit(true); setValue(name); }} >
                            <EditIcon fontSize={"small"} />
                        </Button>
                    </Stack> :
                    <Stack direction='row' padding={'5px 0 30px'} >
                        <NameField value={value} onChange={(e) => setValue(e.target.value)} />
                        <Button sx={{ minWidth: '33px' }} onClick={onChangeAccountName} >
                            <CheckIcon />
                        </Button>
                    </Stack>
                }
            </Stack>
            <QRCode value={address} size={200} />
            <AddressText direction='row'>
                <Typography color='#0376c9' textAlign='center' variant="body2" sx={{ wordBreak: 'break-word' }} >{address}</Typography>
                <Button sx={{ minWidth: '33px' }} onClick={onCopyAddress}>
                    {copied ? <DoneAllIcon /> : <ContentCopyIcon />}
                </Button>
            </AddressText>
            <PrivateKeyButton variant="outlined" onClick={() => setModalType('showPrivateKey')} >Show Private Key</PrivateKeyButton>
        </Stack>
    )
}

const AddressText = styled(Stack)(({
    background: '#e6f2fa',
    width: '100%',
    margin: '20px',
    padding: '5px 10px',
    borderRadius: '30px'
}));

const PrivateKeyButton = styled(Button)(({
    width: '100%',
    borderRadius: '50px',
    padding: '10px'
}))

const NameField = styled(TextField)(({
    div: {
        input: {
            padding: '9px'
        }
    }
}))