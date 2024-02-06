import { Button, Modal, Stack, Divider, Typography, styled } from "@mui/material";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import InfoIcon from '@mui/icons-material/Info';

import { UseChains } from "../../state/chains/indext";

interface IAddNetworkModal {
    open: boolean
    close: any
    Chain: Chain
}

export const AddNetworkModal = ({ open, close, Chain }: IAddNetworkModal) => {
    const { addChain } = UseChains();
    const onAddNetwork = () => {
        if (Chain) {
            addChain(Chain);
            close();
        }
    }
    return (
        <Modal open={open} onClose={close}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <CustomModalContainer>
                <CustomModalHeader>
                    <Header>
                        <img width={25} src={Chain.img} alt={Chain.networkName}></img>
                        <Typography variant="body2">{Chain.networkName}</Typography>
                    </Header>
                    <CustomModalBody>
                        <Typography fontWeight={600} lineHeight='140%' fontSize={26}>Want to add this network?</Typography>
                        <Typography variant="caption">This will allow this network to be used within MetaMask.</Typography>
                        <Stack direction='row' justifyContent='center' alignItems='center'>
                            <Typography variant="h6" lineHeight='1.4' fontWeight={600}>
                                MetaMask does not verify custom networks.
                            </Typography>
                            <CustomToolTip title='Some networks may pose security and/or privacy risks. Understand the risks before adding & using a network.'>
                                <InfoIcon sx={{ fontSize: '14px' }} />
                            </CustomToolTip>

                        </Stack>
                        <Typography variant="h6">Learn about <CustomLink>scams and network security risks.</CustomLink></Typography>
                        <NetworkInfoBox>
                            <Stack direction='row' alignItems='center'>
                                <Typography variant="body2" lineHeight='1.4' fontWeight={600}>
                                    Network name
                                </Typography>
                                <CustomToolTip title='The namae associated with this network.'>
                                    <InfoIcon sx={{ fontSize: '14px' }} />
                                </CustomToolTip>
                            </Stack>
                            <NetworkInfoTxt variant="body2" textAlign='left'>{Chain.networkName}</NetworkInfoTxt>
                            <Stack direction='row' alignItems='center'>
                                <Typography variant="body2" lineHeight='1.4' fontWeight={600}>
                                    Network URL
                                </Typography>
                                <CustomToolTip title='The network used to access this network.'>
                                    <InfoIcon sx={{ fontSize: '14px' }} />
                                </CustomToolTip>
                            </Stack>
                            <NetworkInfoTxt variant="body2" textAlign='left'>{Chain.rpcUrl}</NetworkInfoTxt>
                            <Stack direction='row' alignItems='center'>
                                <Typography variant="body2" lineHeight='1.4' fontWeight={600}>
                                    Chain ID
                                </Typography>
                                <CustomToolTip title='The chain ID used to sign transactions for this network.'>
                                    <InfoIcon sx={{ fontSize: '14px' }} />
                                </CustomToolTip>
                            </Stack>
                            <NetworkInfoTxt variant="body2" textAlign='left'>{Chain.chainId}</NetworkInfoTxt>
                            <Stack direction='row' alignItems='center'>
                                <Typography variant="body2" lineHeight='1.4' fontWeight={600}>
                                    Currency symbol
                                </Typography>
                                <CustomToolTip title="This ticker symbol displayed for this network's currency.">
                                    <InfoIcon sx={{ fontSize: '14px' }} />
                                </CustomToolTip>
                            </Stack>
                            <NetworkInfoTxt variant="body2" textAlign='left'>{Chain.currencySymbol}</NetworkInfoTxt>
                            <Stack direction='row' alignItems='center'>
                                <Typography variant="body2" lineHeight='1.4' fontWeight={600}>
                                    Block explorer URL
                                </Typography>
                                <CustomToolTip title="This ticker symbol displayed for this network's currency.">
                                    <InfoIcon sx={{ fontSize: '14px' }} />
                                </CustomToolTip>
                            </Stack>
                            <NetworkInfoTxt variant="body2" textAlign='left'>{Chain.explorerUrl}</NetworkInfoTxt>
                        </NetworkInfoBox>
                        <Divider />
                        <CustomModalFooter>
                            <CustomButton onClick={close} sx={{ marginRight: '14px' }} variant="outlined">Calcel</CustomButton>
                            <CustomButton onClick={onAddNetwork} variant="contained">Approve</CustomButton>
                        </CustomModalFooter>
                    </CustomModalBody>
                </CustomModalHeader>
            </CustomModalContainer>
        </Modal>
    )
}

const CustomModalContainer = styled(Stack)(({ theme }) => ({
    top: '50%',
    left: '50%',
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    backgroundColor: theme.palette.common.mainBg,
    width: '330px',
    height: '615px',
    display: 'flex',
    borderRadius: '15px',
    alignItems: 'center'
}))

const CustomModalHeader = styled(Stack)({
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '16px',
    marginBottom: '8px'
})

const Header = styled(Stack)({
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50px',
    border: '1px solid #bbc0c5',
    background: '#f2f4f6',
    height: '40px',
    maxWidth: '100%',
    padding: '8px 16px',
    img: {
        marginRight: '10px'
    }
})

const CustomModalBody = styled(Stack)({
    textAlign: 'center',
    color: '#24272a',
    margin: '4px 16px',
})

const CustomToolTip = styled(Tooltip)({
    [`& .${tooltipClasses.tooltip}`]: {
        background: '#fff'
    }
})

const CustomLink = styled(Button)({
    fontSize: '12px',
    padding: '0',
    textTransform: 'none'
})

const NetworkInfoBox = styled(Stack)({
    margin: '24px 10px 16px 10px',
    padding: '16px',
    border: '1px solid #d6d9dc',
    borderRadius: '8px'
})

const NetworkInfoTxt = styled(Typography)({
    textAlign: 'left',
    color: '#535a61',
    marginBottom: '7px'
})

const CustomModalFooter = styled(Stack)({
    flexDirection: 'row',
    padding: '16px 0',
    justifyContent: 'space-around'
})

const CustomButton = styled(Button)({
    borderRadius: '50px',
    textTransform: 'none',
    fontWeight: '400',
    width: '100%',
    padding: '10px'
})