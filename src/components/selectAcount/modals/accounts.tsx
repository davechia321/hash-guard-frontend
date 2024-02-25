import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import Jazzicon from "react-jazzicon/dist/Jazzicon";
import { ethers } from "ethers";
import AddIcon from '@mui/icons-material/Add';

import { getSeed, textEllipsis } from "../../../utils";
import { CustomPrimaryButton } from "../../button/customButton";
import { AccountMoreDetails } from './accountMorDetails';
import { useGlobalContext } from "../../../provider";
import { UseAccount } from "../../../state/account";
import { UseAccounts } from "../../../state/accounts";

interface IAcocuntsProps {
    activeAddr: string
    setModalType: any
    setPrevModal: any
    close: any
    setAccountDetail: any
}

export const Accounts = ({ activeAddr, setModalType, setPrevModal, close, setAccountDetail }: IAcocuntsProps) => {
    const [state] = useGlobalContext();
    const { selectedChain, getTokenList } = UseAccount();
    const [balances, setBalances] = useState<number[]>([]);
    const { selectAccount } = UseAccounts();

    useEffect(() => {
        setPrevModal('');
    }, [setPrevModal]);

    useEffect(() => {
        let accountBalanaces: number[] = [];
        state.accounts.map((account: EncryptedAccount) => {
            const tokenList = account.importedTokens.find((tokenListForChain: TokenListForChain) => tokenListForChain.chainId === selectedChain.chainId);
            const token = tokenList?.tokenList.find((token: Token) => token.tokenSymbol === selectedChain.currencySymbol);
            if (token)
                accountBalanaces.push(token.tokenBalance);
        })
        setBalances(accountBalanaces);
    }, [state.accounts])

    const onSelectAccount = (address: string) => {
        selectAccount(address);
    }

    const onSelectAccountForDetail = (address: string, name: string, encryptedPrivateKey: string) => {
        setAccountDetail({ address, name, encryptedPrivateKey });
        setPrevModal('moreDetails');
        setModalType('accountDetail');
    }

    return (
        <AccountsContainer>
            <Stack gap={0.1} direction="column">
                {state.accounts?.map((account: EncryptedAccount, key: number) => (
                    <AccountItem key={key}
                        onClick={() => onSelectAccount(account.publicKey)}
                        active={activeAddr === account.publicKey ? "active" : ""}
                    >
                        <Stack direction='row' width='95%' onClick={() => close()} >
                            <Jazzicon diameter={25} seed={getSeed(account.publicKey)} />

                            <Stack gap={0.5} direction="column">
                                <Typography variant="h4">{account.name}</Typography>
                                <Typography variant="h5">{account.publicKey ? textEllipsis(account.publicKey, 7) : ''}</Typography>
                            </Stack>

                            <Stack flex={1} gap={0.5} direction="column" justifyContent="space-between" textAlign="right">
                                <Typography variant="h5">{balances[key]?.toFixed(8)} {selectedChain.currencySymbol}</Typography>
                            </Stack>
                        </Stack>
                        <Stack>
                            <AccountMoreDetails
                                address={account.publicKey}
                                name={account.name}
                                encryptedPrivateKey={account.encryptedPrivateKey}
                                onSelectAccountForDetail={onSelectAccountForDetail} />
                        </Stack>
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
        </AccountsContainer >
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