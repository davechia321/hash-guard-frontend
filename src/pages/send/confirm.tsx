import { useNavigate } from "react-router-dom";
import { Stack, Typography, Divider, styled } from "@mui/material"
import Jazzicon from "react-jazzicon/dist/Jazzicon";
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import ArrowForward from "@mui/icons-material/ArrowForward";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import InfoIcon from '@mui/icons-material/Info';

import { ActiveButton, OutlineButton } from "../../components/button/customButton";
import { useGlobalContext } from "../../provider";
import { UseAccount } from "../../state/account";
import { getSeed } from "../../utils";
import { useEffect, useState } from "react";

interface IConfirm {
    receiveAddress: string
    symbol: string
    value: string
    gasFee: number
    maxFee: number
    setConfirm: any
    setOpenMenu: any
}

export const Confirm = ({ receiveAddress, symbol, value, gasFee, maxFee, setConfirm, setOpenMenu }: IConfirm) => {
    const navigate = useNavigate();
    const [state] = useGlobalContext();
    const { selectedAccount, selectedChain, getChainBalance } = UseAccount();
    const [balance, setBalance] = useState<number>(0);
    const handleOpen = () => setOpenMenu(true);

    useEffect(() => {
        const getBalance = getChainBalance();
        setBalance(getBalance || 0);
    }, [selectedAccount, selectedChain])

    return (
        <>
            <Stack direction='row' sx={{ cursor: 'pointer' }} onClick={() => setConfirm(false)} >
                <KeyboardArrowLeftIcon sx={{ color: '#0376c9' }} />
                <Typography color='#0376c9'>Edit</Typography>
            </Stack>
            <Divider />
            <Stack sx={{ cursor: 'pointer', position: 'relative' }} direction='row' justifyContent='space-between' alignItems='center'>
                <Stack padding='9px 0' direction='row' justifyContent='start' width='50%' alignItems='center' >
                    <Jazzicon diameter={25} seed={getSeed(selectedAccount.publicKey)} />
                    <Typography marginLeft='10px'>{selectedAccount.name}</Typography>
                </Stack>
                <ArrowIcon>
                    <ArrowForward />
                </ArrowIcon>
                <Divider orientation="vertical" flexItem />
                <Stack sx={{ cursor: 'pointer' }} padding='9px 0px 9px 30px' direction='row' justifyContent='start' width='50%' alignItems='center' >
                    <Jazzicon diameter={25} seed={getSeed(receiveAddress)} />
                    <Typography marginLeft='10px'>{receiveAddress.slice(0, 6)}...{receiveAddress.slice(-6)}</Typography>
                </Stack>
            </Stack>
            <Divider />
            <Summary>
                <SummaryActionRow>
                    <SummaryAction >Sending {symbol}</SummaryAction>
                </SummaryActionRow>
                <Stack alignItems='flex-start'>
                    <Typography>{Number(value) ? value : '0'} {symbol}</Typography>
                </Stack>
            </Summary>
            <Stack padding='20px 24px'>
                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Stack direction='row' alignItems='center'>
                        <Typography fontWeight={600}>Gas <span style={{ fontSize: '13px', fontWeight: '400', color: '#bbc0c5' }}>(<i>estimated</i>)</span></Typography>
                        <CustomToolTip title="Gas fees are paid to crypto miners who process transactions on the network. MetaMask does not profit from gas fees.
                                            Gas fees are set by the network and fluctuate based on network traffic and transaction complexity.">
                            <InfoIcon sx={{ fontSize: '14px' }} />
                        </CustomToolTip>
                    </Stack>

                    <Typography variant="h5" fontWeight={600}>
                        {gasFee.toFixed(8)} {selectedChain.currencySymbol}
                    </Typography>
                </Stack>

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h6" color='#28a745'>
                        Likely in 30 seconds
                    </Typography>

                    <Typography variant="h5" component="span">
                        <Typography variant="h5" component="span" fontWeight={600}>Max fee:</Typography>
                        <Typography variant="h5" component="span">{maxFee.toFixed(8)} {selectedChain.currencySymbol}</Typography>
                    </Typography>
                </Stack>

                <Divider sx={{ my: 1, margin: '30px 0' }} />

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h5" fontWeight={600}>
                        Total
                    </Typography>

                    <Typography variant="h5" fontWeight={600} textAlign="end" maxWidth={200}>
                        {Number(value) ? value : '0'} {symbol} + {gasFee.toFixed(6)} {selectedChain.currencySymbol}
                    </Typography>
                </Stack>

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h6" component="span">
                        Amount + gas fee
                    </Typography>

                    <Stack direction="row" textAlign="end" width='100%' justifyContent='end'>
                        <Typography variant="h5" component="span" color='#535a61' fontWeight={600}>
                            Max amount:
                        </Typography>

                        <Typography variant="h5" component="span">
                            {Number(value) ? value : '0'} {symbol} + {maxFee.toFixed(6)} {selectedChain.currencySymbol}
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
            <Stack flex={1} />

            <Stack gap={2} direction="column">
                <Divider />

                <Stack gap={2} direction="row">
                    <OutlineButton flex={1} onClick={() => navigate(-1)} >
                        <Typography variant="h5">Reject</Typography>
                    </OutlineButton>
                    {balance < maxFee ?
                        <ActiveButton flex={1} sx={{ backgroundColor: `${balance < maxFee && '#0376c980'}` }} >
                            <Typography variant="h5" >Confirm</Typography>
                        </ActiveButton> :
                        <ActiveButton flex={1} onClick={handleOpen}>
                            <Typography variant="h5" >Confirm</Typography>
                        </ActiveButton>
                    }
                </Stack>
            </Stack>
        </>
    )
}

const ArrowIcon = styled(Stack)(() => ({
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    left: '50%',
    transform: 'translate(-50%,0)',
    width: '30px',
    height: '30px',
    borderRadius: '50px',
    border: '1px solid #d6d9dc',
    background: '#fff',
    svg: {
        color: '#d6d9dc'
    }
}));

const Summary = styled(Stack)(() => ({
    background: '#f2f4f6',
    padding: '16px 24px',
    justifyContent: 'space-evenly'
}))

const SummaryActionRow = styled(Stack)(() => ({
    justifyContent: 'space-between',
    paddingBottom: '10px'
}))

const SummaryAction = styled(Stack)(() => ({
    border: '1px solid #bbc0c5',
    padding: '3px 8px',
    alignItems: 'center',
    textTransform: 'uppercase',
    width: '130px',
    borderRadius: '5px'
}));

const CustomToolTip = styled(Tooltip)({
    [`& .${tooltipClasses.tooltip}`]: {
        background: '#fff'
    }
});