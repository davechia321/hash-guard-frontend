import { Stack, Typography, styled } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import { Layout } from "../../components/layout";
import { GlobalSpacing } from "../../components/layout/common";
import { useGlobalContext } from "../../provider";

/* Icons */
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CameraswitchIcon from '@mui/icons-material/Cameraswitch';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useEffect, useState } from "react";
import { UseAccount } from "../../state/account";

export const TokenAsset = () => {
    const [state] = useGlobalContext();
    const { id } = useParams();
    const { selectedAccount, selectedChain, getTokenList } = UseAccount();
    const [balance, setBalance] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const tokenList = getTokenList();
        // setImportedTokens(tokenList);
        const value = tokenList.find((token: Token) => token.tokenSymbol === id);
        if (value !== undefined && value !== null) {
            setBalance(value.tokenBalance);
        }
    }, [selectedAccount, selectedChain])

    const onBackBtnClick = () => {
        navigate('/');
    }

    const onSendClick = () => {
        navigate(`/send/${id}`);
    }

    // useEffect(() => {
    //     console.log(state.selectedAccount);
    // }, [state.selectedAccount])
    return (
        <Layout>
            <CustomNav onClick={onBackBtnClick}>
                <KeyboardArrowLeftIcon />
                <Typography variant="body2">{selectedAccount?.name} /&nbsp;</Typography>
                <Typography variant="body2" fontWeight={600}>{selectedChain?.currencySymbol}</Typography>
            </CustomNav>
            <DashboardWrpper>
                <Typography variant="h1">
                    {balance?.toFixed(6) || 0}&nbsp;{selectedChain?.currencySymbol}
                </Typography>
                <Stack gap={2} direction="row" alignItems="center">
                    <ActiveButtonContainer onClick={onSendClick}>
                        <Stack className="activeicon-container">
                            <NorthEastIcon fontSize="small" />
                        </Stack>

                        <Typography variant="h6">
                            Send
                        </Typography>
                    </ActiveButtonContainer>

                    <ActiveButtonContainer disabled>
                        <Stack className="activeicon-container">
                            <SwapHorizIcon fontSize="small" />
                        </Stack>

                        <Typography variant="h6">
                            Swap
                        </Typography>
                    </ActiveButtonContainer>

                    <ActiveButtonContainer disabled>
                        <Stack className="activeicon-container">
                            <CameraswitchIcon fontSize="small" />
                        </Stack>

                        <Typography variant="h6">
                            Bridge
                        </Typography>
                    </ActiveButtonContainer>

                    <ActiveButtonContainer disabled>
                        <Stack className="activeicon-container">
                            <TrendingUpIcon fontSize="small" />
                        </Stack>

                        <Typography variant="h6">
                            Portfolio
                        </Typography>
                    </ActiveButtonContainer>
                </Stack>
            </DashboardWrpper>
            <Stack justifyContent='center' alignItems='center' sx={{ padding: '40px 20px' }}>
                <Typography color='#bbc0c5'>You have no transactions</Typography>
            </Stack>
        </Layout>
    )
}

const CustomNav = styled(Stack)(() => ({
    padding: '20px',
    alignItems: 'center',
    cursor: "pointer",
    flexDirection: 'row',
    paddingBottom: '60px',
}));

const DashboardWrpper = styled(GlobalSpacing)(({ theme }) => ({
    gap: 30,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",

    paddingTop: 20,
    paddingBottom: 30,

    h1: {
        fontWeight: 500,
        lineHeight: "1rem",
    },

    [theme.breakpoints.down("sm")]: {
        gap: 20,
        paddingTop: 15,
        paddingBottom: 15,
    },
    // borderBottom: '1px solid black',
    boxShadow: "0px 2px 4px 0 #0000001a"
}));

const ActiveButtonContainer = styled(Stack)<{ disabled?: any }>(({ theme, disabled = "" }) => ({
    gap: 5,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",

    cursor: "pointer",
    opacity: !!disabled ? 0.5 : 1,

    '.activeicon-container': {
        width: 35,
        height: 35,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",

        borderRadius: 50,
        color: theme.palette.common.white,
        backgroundColor: theme.palette.common.primaryMain,
    }
}));