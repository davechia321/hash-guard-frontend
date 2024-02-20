import { useState, useEffect } from "react";
import { Stack, Divider, Typography } from "@mui/material";

import { CustomModal } from "../../components/modal/customModal";
import { CustomTextFieldLabel } from "../../components/input/customTextField";
import { ActiveButton } from "../../components/button/customButton";
import { UseAccount } from "../../state/account";

interface IImportTokenModal {
    tokenModal: boolean
    onImportTokenModalClose: any
}

export const ImportTokenModal = ({ tokenModal, onImportTokenModalClose }: IImportTokenModal) => {
    const { getTokenDatas, addTokenToList } = UseAccount();

    const [tokenContractAddress, setTokenContractAddress] = useState<string>('');
    const [tokenSymbol, setTokenSymbol] = useState<string>('');
    const [tokenDecimal, setTokenDecimal] = useState<number>(0);

    useEffect(() => {
        (async () => {
            if (tokenContractAddress.length !== 42) return;
            if (!/^(0x)?[0-9a-f]{40}$/i.test(tokenContractAddress)) return;
            const tokenMetadata = await getTokenDatas(tokenContractAddress);
            setTokenSymbol(tokenMetadata.symbol);
            setTokenDecimal(tokenMetadata.decimal);
        })()
    }, [tokenContractAddress])

    const handleImportToken = () => {
        addTokenToList({ address: tokenContractAddress, tokenBalance: 0, tokenDecimal, tokenSymbol });
        onImportTokenModalClose();
    }

    return (
        <CustomModal title="Import Token"
            open={tokenModal}
            onClose={onImportTokenModalClose}
            searchState={false}
            searchLabel=""
            modalType="moreDetails"
        >
            <Stack direction="column">
                <Divider />

                <Stack gap={2} direction="column" padding={2}>

                    <Stack gap={2} direction="column">
                        <CustomTextFieldLabel label="Token contract address" onChange={setTokenContractAddress} />
                        <CustomTextFieldLabel value={tokenSymbol} label="Token symbol" onChange={setTokenSymbol} />
                        <CustomTextFieldLabel value={tokenDecimal} label="Token Decimal" type="number" onChange={setTokenDecimal} />
                    </Stack>

                    <ActiveButton onClick={handleImportToken}>
                        <Typography variant="h5">Import</Typography>
                    </ActiveButton>
                </Stack>
            </Stack>
        </CustomModal>
    )
}