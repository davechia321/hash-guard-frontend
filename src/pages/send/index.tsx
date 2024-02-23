import { styled, Stack, Typography, Button, TextField } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

import { useEffect, useState } from 'react';
import { Layout } from '../../components/layout';
import { ManageTransfer } from './manageTransfer';
import { AccountsList } from './accountsList';

import CloseIcon from '@mui/icons-material/Close';

export const Send = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [receiveAddress, setReceiveAddress] = useState<string>('');
    const [accountName, setAccountName] = useState<string>('');
    const [addressValid, setAddressValid] = useState<boolean>(false);
    const [confirm, setConfirm] = useState(false);
    useEffect(() => {
        if (receiveAddress.length !== 42) {
            setAddressValid(false);
            return;
        }
        if (!/^(0x)?[0-9a-f]{40}$/i.test(receiveAddress)) {
            setAddressValid(false);
            return;
        }
        setAddressValid(true);
    }, [receiveAddress])

    const onClearAddress = () => { setReceiveAddress(''); setAccountName('') }
    return (
        <Layout>
            <SendWrapper flex={1}>
                <SendContainer flex={1}>
                    {!confirm &&
                        <>
                            <SendHeader>
                                <Typography variant='h3'>Send to</Typography>
                                <CustomCancelBtn onClick={() => navigate(-1)} >Cancel</CustomCancelBtn>
                            </SendHeader>
                            {addressValid ?
                                <ReceiveAddressInfo>
                                    <Stack>
                                        <Typography variant='body2' color='#0376c9'>{accountName}</Typography>
                                        <Typography variant='caption'>{receiveAddress}</Typography>
                                    </Stack>
                                    <Stack onClick={onClearAddress} sx={{ cursor: 'pointer' }} >
                                        <CloseIcon />
                                    </Stack>
                                </ReceiveAddressInfo> :
                                <CustomTextField value={receiveAddress} placeholder='Enter public address (0x) or ENS name' onChange={(e) => setReceiveAddress(e.target.value)}></CustomTextField>
                            }
                        </>
                    }

                    {addressValid ? <ManageTransfer receiveAddress={receiveAddress} setConfirm={setConfirm} confirm={confirm} /> : <AccountsList setReceiveAddress={setReceiveAddress} setName={setAccountName} />}
                </SendContainer>
            </SendWrapper>
        </Layout>
    )
}

const SendWrapper = styled(Stack)(() => ({
    padding: '20px',
    alignItems: 'center'
}));

const SendContainer = styled(Stack)(({ theme }) => ({
    width: '408px',
    [theme.breakpoints.down('md')]: {
        width: '100%'
    }
}));

const SendHeader = styled(Stack)(() => ({
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
}));

const CustomCancelBtn = styled(Button)(() => ({
    textTransform: 'none',
    position: 'absolute',
    right: '0',
    top: '1',
    ":hover": {
        background: 'none'
    }
}));

const CustomTextField = styled(TextField)(() => ({
    paddingTop: '20px',
    borderRadius: '10px',
    div: {
        borderRadius: '10px'
    }
}));

const ReceiveAddressInfo = styled(Stack)(() => ({
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '20px',
    border: '1px solid #0376c9',
    borderRadius: '10px',
    padding: '10px'
}))