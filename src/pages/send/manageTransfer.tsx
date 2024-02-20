import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BigNumber } from "ethers";
import { Stack, styled, TextField, Button } from "@mui/material";

import { useGlobalContext } from "../../provider";
import { UseAccount } from "../../state/account";
import { CustomModal } from "../../components/modal/customModal";
import { SendInfo } from "./sendInfo";
import { Confirm } from "./confirm";

export const ManageTransfer = ({ receiveAddress, confirm, setConfirm }: { receiveAddress: string, confirm: boolean, setConfirm: any }) => {
  const [state, { dispatch }] = useGlobalContext();
  const { getGasFees, selectedAccount, selectedChain, send } = UseAccount();
  const navigate = useNavigate();

  const [symbol, setSymbol] = useState<any>(selectedChain.currencySymbol);
  const [currencyValue, setCurrencyValue] = useState<any>(0);
  const [tokenValue, setTokenValue] = useState<string>('');
  const [address, setAddress] = useState<string>(selectedAccount.publicKey);
  const [decimal, setDecimal] = useState<number>(18);
  const [gasFee, setGasFee] = useState(0);
  const [maxFee, setMaxFee] = useState(0);
  const [gasLimit, setGasLimit] = useState('');
  const [gasPrice, setGasPrice] = useState<BigNumber>(BigNumber.from('0'));
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const updateGasFees = async () => {
      const gasFees = await getGasFees(address, symbol, receiveAddress, Number(tokenValue) ? tokenValue : '0', decimal);
      // console.log(gasFees);
      if (gasFees) {
        // console.log(gasFees.gasFee, gasFees.maxFee, gasFees.gasPrice, gasFees.gasLimit)
        setGasFee(Number(gasFees.gasFee));
        setMaxFee(Number(gasFees.maxFee));
        setGasPrice(gasFees.gasPrice);
        setGasLimit(gasFees.gasLimit);
      }
    }
    updateGasFees();
    setTimeout(() => {
      updateGasFees();
    }, 10000);
  }, [address, decimal, tokenValue, symbol]);

  const handleClose = () => setOpenMenu(false);

  const tokenSend = async () => {
    // send();
    // if (symbol === selectedChain.currencySymbol) {
    //   sendCoin(receiveAddress, tokenValue, gasLimit, gasPrice);
    // } else {
    //   sendToken(address, receiveAddress, tokenValue, gasLimit, gasPrice);
    // }
    // navigate(-1);
  }

  const onPrivatePasswordChange = (value: string) => {
    dispatch({
      type: 'privatePassword',
      payload: value
    })
  }

  return (
    <ManageTransferWrapper flex={1}>
      {!confirm ?
        <SendInfo
          symbol={symbol}
          tokenValue={tokenValue}
          currencyValue={currencyValue}
          gasFee={gasFee}
          maxFee={maxFee}
          setSymbol={setSymbol}
          setCurrencyValue={setCurrencyValue}
          setAddress={setAddress}
          setDecimal={setDecimal}
          setTokenValue={setTokenValue}
          setConfirm={setConfirm}
        /> :
        <Confirm
          receiveAddress={receiveAddress}
          gasFee={gasFee}
          maxFee={maxFee}
          symbol={symbol}
          value={tokenValue}
          setConfirm={setConfirm}
          setOpenMenu={setOpenMenu}
        />
      }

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