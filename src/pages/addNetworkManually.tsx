import { useState } from "react";
import { Breadcrumbs, Divider, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import { Layout } from "../components/layout";
import { GlobalSpacing } from "../components/layout/common";
import { CustomTextFieldLabel, } from "../components/input/customTextField";
import { ActiveButton, OutlineButton } from "../components/button/customButton";
import { useNavigate } from "react-router-dom";
import { NetworkSettingHeader } from "../components/networkSettingHeader";
import { UseChains } from "../state/chains/indext";

export const AddNetworkManually = () => {
    const { checkRpc, addChain } = UseChains();
    const [networkName, setNetworkName] = useState<string>('');
    const [rpcUrl, setRpcUrl] = useState<string>('');
    const [chainId, setChainId] = useState<number>(1);
    const [currencySymbol, setCurrencySymbol] = useState<string>('');
    const [explorerUrl, setExplorerUrl] = useState<string>('');

    const navigate = useNavigate();

    const onToNetworks = () => {
        navigate("/settings/network")
    }

    const onToAddNetworks = () => {
        navigate("/settings/addnetwork")
    }

    const onCancel = () => {
        navigate("/settings/network")
    }

    const onSave = async () => {
        const rpcState = await checkRpc(rpcUrl);
        if (!rpcState) return;
        if (rpcState !== Number(chainId)) return;
        const newChainInfo: Chain = {
            chainId,
            currencySymbol,
            explorerUrl,
            network: 'mainnet',
            networkName,
            rpcUrl,
        }
        addChain(newChainInfo);
        navigate("/settings/network");
    }

    return (
        <Layout>
            <Stack direction="column" alignItems="center">
                <AddNetworkContainer>
                    <NetworkSettingHeader />

                    <Stack gap={1} direction="column">
                        <Breadcrumbs aria-label="breadcrumb">
                            <Stack sx={{ cursor: "pointer" }} onClick={onToNetworks}>
                                <Typography variant="h3" sx={{ opacity: 0.5 }}>Networks</Typography>
                            </Stack>

                            <Stack sx={{ cursor: "pointer" }} onClick={onToAddNetworks}>
                                <Typography variant="h3" sx={{ opacity: 0.5 }}>Add a network</Typography>
                            </Stack>

                            <Typography variant="h3">Add a network manusally</Typography>
                        </Breadcrumbs>

                        <Stack gap={2} direction="column">
                            <Divider />

                            <Stack gap={2} direction="column" padding={2}>
                                <CustomTextFieldLabel label="Network name" onChange={setNetworkName} />
                                <CustomTextFieldLabel label="New RPC URL" onChange={setRpcUrl} />
                                <CustomTextFieldLabel label="Chain ID" onChange={setChainId} />
                                <CustomTextFieldLabel label="Currency symbol" onChange={setCurrencySymbol} />
                                <CustomTextFieldLabel label="Block explorer URL (Optional)" onChange={setExplorerUrl} />
                            </Stack>

                            <Stack gap={2} direction="row">
                                <OutlineButton width={120} onClick={onCancel}>
                                    <Typography variant="h5">Cancel</Typography>
                                </OutlineButton>

                                <ActiveButton width={120} onClick={onSave}>
                                    <Typography variant="h5">Save</Typography>
                                </ActiveButton>
                            </Stack>
                        </Stack>
                    </Stack>
                </AddNetworkContainer>
            </Stack>
        </Layout>
    )
}

const AddNetworkContainer = styled(GlobalSpacing)(({ theme }) => ({
    gap: 30,
    display: "flex",
    flexDirection: "column",

    width: "100%",
    maxWidth: 1000,
    paddingTop: 20,
    paddingBottom: 20,

    h3: {
        fontWeight: 400,
    },

    [theme.breakpoints.down("sm")]: {
        gap: 20,
        paddingTop: 15,
        paddingBottom: 15,
    }
}))
