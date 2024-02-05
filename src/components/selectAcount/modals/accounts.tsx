import { useEffect } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import Jazzicon from "react-jazzicon/dist/Jazzicon";

import AddIcon from '@mui/icons-material/Add';

import { getSeed, textEllipsis } from "../../../utils";
import { CustomPrimaryButton } from "../../button/customButton";
import { AccountMoreDetails } from './accountMorDetails';

interface IAcocuntsProps {
    activeAddr: string
    setActiveAddr: any
    setModalType: any
    setPrevModal: any
}

const accountsList = [
    {
        name: "Account-1",
        address: "0xBb44da3DAeC07F8dB42DeCB76bCBa0900A1C7d50",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-2",
        address: "0xf72FB5f2728C3B63a35c98c4A01417cc82D3983B",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-3",
        address: "0xF79a17Ab4857Bd6D64d3309AC6dF4Cf522B7bF45",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-4",
        address: "0x4b082a63C0aDF2b6F903e456fA9eF3cDda4a9E73",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-5",
        address: "0x5Afb7c8a84e4941DeAdD1c474cE036ABc740cE9e",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-6",
        address: "0xDe453633Ef31F117598B684277c31966d1ef8b54",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-7",
        address: "0xFb88C22E4D6D49441eE6FeE8c4D39C0654051224",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    }, {
        name: "Account-8",
        address: "0xEA6f766751A0715f4f9D1c82c2d0F99492413354",
        balanceUSD: "$0.00USD",
        balance: "0 MATIC",
    },
]

export const Accounts = ({ activeAddr, setActiveAddr, setModalType, setPrevModal }: IAcocuntsProps) => {
    useEffect(() => {
        setPrevModal('');
    }, [setPrevModal])
    return (
        <AccountsContainer>
            <Stack gap={0.1} direction="column">
                {accountsList.map((account, key: number) => (
                    <AccountItem key={key}
                        onClick={() => { setActiveAddr(account.address) }}
                        active={activeAddr === account.address ? "active" : ""}
                    >
                        <Jazzicon diameter={25} seed={getSeed(account.address)} />

                        <Stack gap={0.5} direction="column">
                            <Typography variant="h4">{account.name}</Typography>
                            <Typography variant="h5">{textEllipsis(account.address, 7)}</Typography>
                        </Stack>

                        <Stack flex={1} gap={0.5} direction="column" justifyContent="space-between" textAlign="right">
                            <Typography variant="h5">{account.balance}</Typography>
                            <Typography variant="h5">{account.balanceUSD}</Typography>
                        </Stack>
                        <AccountMoreDetails />
                    </AccountItem>
                ))}
            </Stack>

            <Stack paddingX="15px">
                <CustomPrimaryButton onClick={() => { setModalType('addAccount'); }}>
                    <AddIcon fontSize="small" />
                    <Typography variant="h5">
                        Add account or hardware wallet
                    </Typography>
                </CustomPrimaryButton>
            </Stack>
        </AccountsContainer>
    )
}

const AccountsContainer = styled(Stack)(({ theme }) => ({
    gap: 15,
    display: "flex",
    flexDirection: "column",
    paddingBottom: 15,

    h5: {
        fontWeight: 400,
    }
}))

const AccountItem = styled(Stack)<{ active: string }>(({ theme, active }) => ({
    gap: 10,
    display: "flex",
    flexDirection: "row",
    // alignItems: "center",
    position: "relative",

    padding: "15px 20px",
    cursor: "pointer",
    backgroundColor: !!active ? theme.palette.common.primaryLight : undefined,

    '&:hover': {
        backgroundColor: !active ? theme.palette.common.primaryDark : undefined,
    },

    '&::after': {
        width: 4,
        top: 5, left: 5,
        position: "absolute",
        height: 'calc(100% - 10px)',
        content: !!active ? `""` : undefined,
        backgroundColor: theme.palette.common.primaryMain,
        borderRadius: 10,
    },
}))