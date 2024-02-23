import { useEffect, useState } from "react"
import { Stack, Typography, styled } from "@mui/material"
import Jazzicon from "react-jazzicon/dist/Jazzicon";

import { useGlobalContext } from "../../provider";
import { getSeed, textEllipsis } from "../../utils";
import { UseAccount } from "../../state/account";

export const AccountsList = ({ setReceiveAddress, setName }: any) => {
    const [state] = useGlobalContext();
    const { selectedAccount } = UseAccount();
    const [accounts, setAccounts] = useState<EncryptedAccount[]>([]);

    useEffect(() => {
        const customAccounts = state.accounts;
        const updatedAccounts = customAccounts.filter((account: EncryptedAccount) => account.publicKey !== selectedAccount.publicKey);
        setAccounts(updatedAccounts);
    }, [])
    return (
        <AccountsListWrapper>
            <Typography variant="h4" fontWeight={600} color='#535a61'>Your accounts</Typography>
            {accounts.map((account: EncryptedAccount, key: number) => (
                <AccountItem key={key} onClick={() => { setReceiveAddress(account.publicKey); setName(account.name) }}>
                    <Stack direction='row' width='95%' alignItems='center'>
                        <Jazzicon diameter={25} seed={getSeed(account.publicKey)} />

                        <Stack gap={0.5} direction="column" paddingLeft='13px'>
                            <Typography variant="h4" fontWeight={600}>{account.name}</Typography>
                            <Typography variant="h5">{account.publicKey ? textEllipsis(account.publicKey, 7) : ''}</Typography>
                        </Stack>
                    </Stack>
                </AccountItem>
            ))}
        </AccountsListWrapper>
    )
}

const AccountsListWrapper = styled(Stack)(() => ({
    padding: '20px 10px'
}));


const AccountItem = styled(Stack)(({ theme }) => ({
    gap: 10,
    display: "flex",
    flexDirection: "row",
    position: "relative",

    paddingTop: "20px",
    cursor: "pointer",
}));