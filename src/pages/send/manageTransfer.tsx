import { useEffect, useRef, useState } from "react";
import { Stack, Typography, styled, Select, MenuItem, Divider, TextField, Button } from "@mui/material";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import InfoIcon from '@mui/icons-material/Info';

import { useGlobalContext } from "../../provider";
import { ActiveButton, OutlineButton } from "../../components/button/customButton";
import { UseAccount } from "../../state/account";
import { CustomModal } from "../../components/modal/customModal";

export const ManageTransfer = ({ receiveAddress }: { receiveAddress: string }) => {
  const [state, { dispatch }] = useGlobalContext();
  const { getGasFees, sendCoin, sendToken } = UseAccount();

  const [symbol, setSymbol] = useState<any>(state.selectedChain.currencySymbol);
  const [currencyValue, setCurrencyValue] = useState<any>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [tokenValue, setTokenValue] = useState<string>('');
  const [address, setAddress] = useState<string>(state.selectedAccount.publicKey);
  const [decimal, setDecimal] = useState<number>(18);
  const [gasFee, setGasFee] = useState(0);
  const [maxFee, setMaxFee] = useState(0);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    (async () => {
      const gasFees = await getGasFees(address, symbol, receiveAddress, Number(tokenValue) ? tokenValue : '0', decimal);
      if (gasFees) {
        setGasFee(Number(gasFees.gasLimit));
        setMaxFee(Number(gasFees.maxFee));
      }
    })()
  }, [address, decimal, tokenValue, symbol]);

  const handleChange = (e: string) => {
    const [integerPart, decimalPart] = String(e).split('.');
    let newValue = parseInt(integerPart, 10).toString();
    if (decimalPart !== undefined) {
      newValue += '.' + decimalPart;
    }
    setTokenValue(newValue);
  }

  const handleClose = () => setOpenMenu(false);
  const handleOpen = () => setOpenMenu(true);

  const inputFocus = () => {
    if (inputRef.current)
      inputRef.current.focus();
  }

  const tokenSend = async () => {
    if (symbol === state.selectedChain.currencySymbol) {
      sendCoin(receiveAddress, tokenValue);
    } else {
      sendToken();
    }
  }


  const onPrivatePasswordChange = (value: string) => {
    dispatch({
      type: 'privatePassword',
      payload: value
    })
  }

  return (
    <ManageTransferWrapper flex={1}>
      <Stack direction='row' alignItems='center' justifyContent='space-between'>
        <Typography>Assets:</Typography>
        <CustomSelect defaultValue={state.selectedChain.currencySymbol} onChange={(e) => setSymbol(e.target.value)}>
          <MenuItem
            value={state.selectedChain.currencySymbol}
            onClick={() => { setCurrencyValue(state.selectedAccount.balance); setAddress(state.selectedAccount.publicKey); setDecimal(18) }}
          >
            <Stack direction='row' alignItems='center'>
              <img style={{ borderRadius: '50px' }} width={35} height={35} src={state.selectedChain.img} alt="token"></img>
              <Stack marginLeft='10px'>
                <Typography variant="body2">{state.selectedChain.currencySymbol}</Typography>
                <Typography variant="caption">Balance: {state.selectedAccount.balance} {state.selectedChain.currencySymbol}</Typography>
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
                    <Stack sx={{ width: '35px', height: '35px', borderRadius: '50px', background: '#c5c5c5' }} justifyContent='center' alignItems='center' >

                      <Typography variant='h4' fontWeight={600} >{token.tokenSymbol.slice(0, 1)}</Typography>
                    </Stack>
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
          <MaxBtn state={false} >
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

        {/* <Stack gap={1} direction="row" justifyContent="end">
          <Typography variant="h5">$2.84</Typography>
        </Stack> */}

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
          <OutlineButton flex={1} >
            <Typography variant="h5">Cancel</Typography>
          </OutlineButton>

          <ActiveButton flex={1} sx={{ backgroundColor: `${state.selectedAccount.balance < maxFee && '#0376c980'}` }} onClick={handleOpen}>
            <Typography variant="h5" >Confirm</Typography>
          </ActiveButton>
        </Stack>
      </Stack>

      <CustomModal
        title='Enter Private Password'
        open={openMenu} onClose={handleClose}
        searchState={false}
        setModalType={''}
        modalType={'moreDetails'}
        prevModal={'moreDetails'}
        searchLabel="Search accounts"
      >
        <ModalContainer>
          <TextField
            hiddenLabel
            size="small"
            type="password"
            onChange={(e) => onPrivatePasswordChange(e.target.value)}
          />
          <ButtonGroup>
            <Button variant="outlined" onClick={handleClose}>Cancel</Button>
            <Button variant="contained" onClick={tokenSend}>Confirm</Button>
          </ButtonGroup>
        </ModalContainer>
      </CustomModal>
    </ManageTransferWrapper>
  )
}

const ManageTransferWrapper = styled(Stack)(() => ({
  marginTop: '20px',
  display: "flex",
  flexDirection: "column",
}));

const CustomSelect = styled(Select)(() => ({
  div: {
    padding: '3px 7px'
  },
  width: '70%'
}))

const MaxBtn = styled(Stack)<{ state: boolean }>(({ state }) => ({
  borderRadius: '20px',
  border: `1px solid #0376c9`,
  justifyContent: 'center',
  alignItems: 'center',
  width: '50px',
  opacity: `${state ? 1 : 0.5}`,
  color: '#0376c9'
}));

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

const ModalContainer = styled(Stack)(({ theme }) => ({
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