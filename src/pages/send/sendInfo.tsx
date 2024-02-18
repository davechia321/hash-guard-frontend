import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Stack, Typography, styled, Select, MenuItem, Divider, } from "@mui/material";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import InfoIcon from '@mui/icons-material/Info';

import { ActiveButton, OutlineButton } from "../../components/button/customButton";
import { useGlobalContext } from "../../provider";

interface ISendInfo {
    symbol: any
    tokenValue: string
    currencyValue: number
    gasFee: number
    maxFee: number
    setSymbol: any
    setCurrencyValue: any
    setAddress: any
    setDecimal: any
    setTokenValue: any
    setConfirm: any
}

export const SendInfo = ({ tokenValue, symbol, currencyValue, gasFee, maxFee, setSymbol, setCurrencyValue, setAddress, setDecimal, setTokenValue, setConfirm }: ISendInfo) => {
    const [state, { dispatch }] = useGlobalContext();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const navigate = useNavigate();

    const inputFocus = () => {
        if (inputRef.current)
            inputRef.current.focus();
    }
    const handleChange = (e: string) => {
        const [integerPart, decimalPart] = String(e).split('.');
        let newValue = parseInt(integerPart, 10).toString();
        if (decimalPart !== undefined) {
            newValue += '.' + decimalPart;
        }
        setTokenValue(Number(newValue) ? newValue : '0');
    }

    return (
        <>
            <Stack direction='row' alignItems='center' justifyContent='space-between'>
                <Typography>Assets:</Typography>
                <CustomSelect defaultValue={state.selectedChain.currencySymbol} onChange={(e) => setSymbol(e.target.value)}>
                    <MenuItem
                        value={state.selectedChain.currencySymbol}
                        onClick={() => { setCurrencyValue(state.selectedAccount.balance[state.selectedChain.networkName]); setAddress(state.selectedAccount.publicKey); setDecimal(18) }}
                    >
                        <Stack direction='row' alignItems='center'>
                            {state.selectedChain.img ?
                                <img style={{ borderRadius: '50px' }} width={35} height={35} src={state.selectedChain.img} alt="token"></img> :
                                <TokenIcon>{state.selectedChain.networkName.slice(0, 1)}</TokenIcon>
                            }
                            <Stack marginLeft='10px'>
                                <Typography variant="body2">{state.selectedChain.currencySymbol}</Typography>
                                <Typography variant="caption">Balance: {state.selectedAccount.balance[state.selectedChain.networkName]} {state.selectedChain.currencySymbol}</Typography>
                            </Stack>
                        </Stack>
                    </MenuItem>
                    {Object.keys(state.selectedAccount.importedTokens).map((network: string, key: number) => {
                        const token = state.selectedAccount.importedTokens[network];
                        return (
                            <MenuItem
                                key={key}
                                value={token.tokenSymbol}
                                onClick={() => { setCurrencyValue(token.tokenBalance); setAddress(token.address); setDecimal(token.tokenDecimal) }}
                            >
                                <Stack direction='row' alignItems='center'>
                                    {token.img ?
                                        <img style={{ borderRadius: '50px' }} width={35} height={35} src={state.selectedChain.img} alt="token"></img> :
                                        <TokenIcon>
                                            <Typography variant='h4' fontWeight={600} >{token.tokenSymbol.slice(0, 1)}</Typography>
                                        </TokenIcon>
                                    }
                                    <Stack marginLeft='10px'>
                                        <Typography variant="body2">{token.tokenSymbol}</Typography>
                                        <Typography variant="caption">Balance: {token.tokenBalance} {token.tokenSymbol}</Typography>
                                    </Stack>
                                </Stack>
                            </MenuItem>
                        )
                    })}
                </CustomSelect>
            </Stack>

            <Stack direction='row' justifyContent='space-between' alignItems='center' marginTop='20px'>
                <Stack alignItems='center'>
                    <Typography>Amount:</Typography>
                    <MaxBtn state >
                        <Typography color='#0376c9' variant="caption">Max</Typography>
                    </MaxBtn>
                </Stack>

                <Stack width='70%'>
                    <CustomOutlinedInput onClick={inputFocus}>
                        <Stack direction='row'>
                            <input
                                onChange={(e) => handleChange(e.target.value)}
                                type="number"
                                ref={inputRef}
                                style={{ border: 'none', width: `${20 + String(tokenValue).length * 10}px` }}
                                placeholder="0"
                                value={tokenValue}
                            />
                            <Typography>{symbol}</Typography>
                        </Stack>
                    </CustomOutlinedInput>
                    {Number(tokenValue) > currencyValue &&
                        <Stack>
                            <Typography color='#d73847' variant="caption">Insufficient funds for gas</Typography>
                        </Stack>
                    }
                </Stack>
            </Stack>

            <GasFeeContainer gap={1} p={1.5} pb={2} mt={2}>
                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Stack direction='row' alignItems='center'>
                        <Typography fontWeight={600}>Gas <span style={{ fontSize: '13px', fontWeight: '400', color: '#bbc0c5' }}>(<i>estimated</i>)</span></Typography>
                        <CustomToolTip title="Gas fees are paid to crypto miners who process transactions on the network. MetaMask does not profit from gas fees.
                                            Gas fees are set by the network and fluctuate based on network traffic and transaction complexity.">
                            <InfoIcon sx={{ fontSize: '14px' }} />
                        </CustomToolTip>
                    </Stack>

                    <Typography variant="h5" fontWeight={600}>
                        {gasFee.toFixed(8)}&nbsp;{symbol}
                    </Typography>
                </Stack>

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h6">
                        Likely in 30 seconds
                    </Typography>

                    <Typography variant="h5" component="span">
                        <Typography variant="h5" component="span" fontWeight={600}>Max fee:</Typography>
                        <Typography variant="h5" component="span">{maxFee.toFixed(8)}&nbsp;{symbol}</Typography>
                    </Typography>
                </Stack>

                <Divider sx={{ my: 1 }} />

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h5" fontWeight={600}>
                        Total
                    </Typography>

                    <Typography variant="h5" fontWeight={600} textAlign="end" maxWidth={200}>
                        {Number(tokenValue) ? tokenValue : '0'}&nbsp;{symbol} + {gasFee.toFixed(8)} {state.selectedChain.currencySymbol}
                    </Typography>
                </Stack>

                <Stack gap={1} direction="row" justifyContent="space-between">
                    <Typography variant="h6" component="span">
                        Amount + gas fee
                    </Typography>

                    <Stack direction="row" textAlign="end" width='100%' justifyContent='end'>
                        <Typography variant="h6" component="span" fontWeight={600}>
                            Max amount:
                        </Typography>

                        <Typography variant="h6" component="span">
                            {Number(tokenValue) ? tokenValue : '0'}&nbsp;{symbol} + {gasFee.toFixed(8)} {state.selectedChain.currencySymbol}
                        </Typography>
                    </Stack>
                </Stack>

            </GasFeeContainer>

            <Stack flex={1} />

            <Stack gap={2} direction="column">
                <Divider />

                <Stack gap={2} direction="row">
                    <OutlineButton flex={1} onClick={() => navigate(-1)} >
                        <Typography variant="h5" >Cancel</Typography>
                    </OutlineButton>

                    <ActiveButton flex={1} onClick={() => setConfirm(true)}>
                        <Typography variant="h5" >Next</Typography>
                    </ActiveButton>
                </Stack>
            </Stack>
        </>
    )
}

const CustomOutlinedInput = styled(Stack)(() => ({
    border: '1px solid #d6d9dc',
    borderRadius: '5px',
    padding: '15px 10px',
    '& input': {
        // maxWidth: '15ch',
        border: 'none',
        fontSize: '18px',
        '&:focus-visible': {
            border: 'none'
        },
        '&:focus': {
            outline: 'none',
        },
        '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
            display: 'none',
            appearance: 'none',
        },
    }
}));

const GasFeeContainer = styled(Stack)(({ theme }) => ({
    flexDirection: 'column',
    border: '1px solid #bbc0c5',
    borderRadius: '8px',

    span: {
        opacity: 0.75
    },

    h6: {
        color: theme.palette.common.activeColor,
    }
}));

const CustomToolTip = styled(Tooltip)({
    [`& .${tooltipClasses.tooltip}`]: {
        background: '#fff'
    }
});


const CustomSelect = styled(Select)(() => ({
    div: {
        padding: '3px 7px'
    },
    width: '70%'
}))

const MaxBtn = styled(Stack)<{ state?: any }>(({ state }) => ({
    borderRadius: '20px',
    border: `1px solid #0376c9`,
    justifyContent: 'center',
    alignItems: 'center',
    width: '50px',
    opacity: `${state ? 1 : 0.5}`,
    color: '#0376c9',
    cursor: 'pointer'
}));

const TokenIcon = styled(Stack)(() => ({
    width: '35px',
    height: '35px',
    borderRadius: '50px',
    background: '#c5c5c5',
    justifyContent: 'center',
    alignItems: 'center'
}))