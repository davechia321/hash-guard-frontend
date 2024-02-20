import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { ChainLists, defaultTestChainLists } from "../../config/chainLists";
import { UseChains } from "../../state/chains/indext";
import { UseAccount } from "../../state/account";
import { useGlobalContext } from "../../provider";
import { ChainsListModal } from "./chainsListModal";

export const SelectChain = () => {
    const [state] = useGlobalContext();
    const { selectedAccount, selectedChain } = UseAccount();
    const { loadChains, saveChains, loadSelectedChain, saveDefaultChain } = UseChains();
    const [activeChain, setActiveChain] = useState<number>(1);
    const [openMenu, setOpenMenu] = useState<boolean>(false);

    const handleOpen = () => setOpenMenu(true);
    const handleClose = () => setOpenMenu(false);

    useEffect(() => {
        const chains = localStorage.getItem('selectedChainId');
        if (!chains) {
            const defaultChain = ChainLists.ethereum;
            const defaultTestChain = defaultTestChainLists.goerli;
            saveChains([defaultChain, defaultTestChain]);
            saveDefaultChain(defaultChain.chainId.toString());
        } else {
            loadChains();
            loadSelectedChain();
        }
    }, [])

    useEffect(() => {
        if (selectedChain?.chainId)
            setActiveChain(selectedChain?.chainId)
    }, [selectedChain])

    return (
        <SelectChainWrapper>
            <SelectChainContainer onClick={handleOpen}>
                {selectedChain?.img ?
                    <img style={{ borderRadius: '50%', width: '20px', height: '20px' }} alt={selectedChain?.currencySymbol} src={selectedChain?.img}></img> :
                    <ChainIcon>{selectedChain?.networkName.slice(0, 1)}</ChainIcon>
                }
                <Typography variant="h5">{selectedChain?.networkName}</Typography>
                <KeyboardArrowDownIcon fontSize="small" />
            </SelectChainContainer>

            <ChainsListModal
                open={openMenu}
                close={handleClose}
                chains={state.chains}
                activeChain={activeChain}
                setActiveChain={setActiveChain}
            />

        </SelectChainWrapper>
    )
}

const SelectChainWrapper = styled(Stack)({
    display: "flex",
    flexDirection: "column",
})

const SelectChainContainer = styled(Stack)(({ theme }) => ({
    maxWidth: 250,
    borderRadius: 15,
    padding: "3px 10px",
    cursor: "pointer",

    gap: 5,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: theme.palette.common.primaryDark,
}))

const ChainIcon = styled(Stack)(({ theme }) => ({
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f2f4f6',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
}))