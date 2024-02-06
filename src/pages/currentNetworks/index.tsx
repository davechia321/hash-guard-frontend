import { useState } from "react";
import { Divider, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import HttpsIcon from '@mui/icons-material/Https';
import CheckIcon from '@mui/icons-material/Check';

import { Layout } from "../../components/layout";
import { GlobalSpacing } from "../../components/layout/common";
import { CustomTextFieldLabel, SearchField } from "../../components/input/customTextField";
import { ActiveButton } from "../../components/button/customButton";
import { lineaImg, ethereumImg } from "../../assets/image";
import { useNavigate } from "react-router-dom";
import { NetworkSettingHeader } from "../../components/networkSettingHeader";

const chainColors: any = {
    5: "#1098fc",
    11155111: "#cfb5f0",
    59140: "#62dfff"
}

export const CurrentNetworks = () => {
    const navigate = useNavigate();
    const [searchNetwork, setSearchNetwork] = useState<string>("");

    const onChangeSearchNetwork = ({ target }: any) => {
        setSearchNetwork(target.value)
    }

    const onToAddNetwork = () => {
        navigate("/settings/addnetwork")
    }

    return (
        <Layout>
            <Stack direction="column" alignItems="center">
                <AddNetworkContainer>
                    <NetworkSettingHeader />

                    <Stack gap={1} direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Networks
                        </Typography>

                        <ActiveButton onClick={onToAddNetwork}>
                            <Typography variant="h5">
                                Add a network
                            </Typography>
                        </ActiveButton>
                    </Stack>

                    <Stack direction="column">
                        <Divider />

                        <Stack direction="row">
                            <Stack flex={1} gap={2} direction="column" padding={2}>
                                <SearchField value={searchNetwork}
                                    placeholder="Search for a previously added network"
                                    onChange={onChangeSearchNetwork}
                                />

                                <Stack gap={3} direction="column" pb={3}>
                                    <NetworkItem active="true">
                                        <CheckIcon fontSize="small" color="success" />

                                        <Stack className="chain_avatar_container">
                                            <img alt="" src={ethereumImg} />
                                        </Stack>

                                        <Typography variant="h5">
                                            Ethereum Mainnet
                                        </Typography>

                                        <HttpsIcon fontSize="small" color="disabled" />
                                    </NetworkItem>

                                    <NetworkItem>
                                        <CheckIcon fontSize="small" color="success" />

                                        <Stack className="chain_avatar_container">
                                            <img alt="" src={lineaImg} />
                                        </Stack>

                                        <Typography variant="h5">
                                            Linea Mainnet
                                        </Typography>

                                        <HttpsIcon fontSize="small" color="disabled" />
                                    </NetworkItem>
                                </Stack>

                                <Typography variant="h5">
                                    Test networks
                                </Typography>

                                <Stack gap={3} direction="column">
                                    <NetworkItem chainid={5}>
                                        <CheckIcon fontSize="small" color="success" />

                                        <Stack className="chain_avatar_container">
                                            <Typography variant="h6">G</Typography>
                                        </Stack>

                                        <Typography variant="h5">
                                            Goeli testnetwork
                                        </Typography>

                                        <HttpsIcon fontSize="small" color="disabled" />
                                    </NetworkItem>

                                    <NetworkItem chainid={11155111}>
                                        <CheckIcon fontSize="small" color="success" />

                                        <Stack className="chain_avatar_container">
                                            <Typography variant="h6">S</Typography>
                                        </Stack>

                                        <Typography variant="h5">
                                            Sepolia test network
                                        </Typography>

                                        <HttpsIcon fontSize="small" color="disabled" />
                                    </NetworkItem>

                                    <NetworkItem chainid={59140}>
                                        <CheckIcon fontSize="small" color="success" />

                                        <Stack className="chain_avatar_container">
                                            <Typography variant="h6">L</Typography>
                                        </Stack>

                                        <Typography variant="h5">
                                            Linea Goerli test network
                                        </Typography>

                                        <HttpsIcon fontSize="small" color="disabled" />
                                    </NetworkItem>
                                </Stack>
                            </Stack>

                            <Divider orientation="vertical" flexItem />

                            <Stack flex={1} gap={2} direction="column" padding={2}>
                                <CustomTextFieldLabel disabled
                                    value="Linea goerli test network"
                                    onChange={() => { }}
                                    label="Network name"
                                />

                                <CustomTextFieldLabel disabled
                                    value="https://linea-goerli.infura.io/v3/"
                                    onChange={() => { }}
                                    label="New RPC URL"
                                />

                                <CustomTextFieldLabel disabled
                                    onChange={() => { }}
                                    label="Chain ID"
                                    value="59140"
                                />

                                <Stack gap={1} direction="column">
                                    <Typography variant="h5" fontWeight={500}>
                                        Currency symbol
                                    </Typography>

                                    <Stack padding={1} sx={{ opacity: 0.5 }}>
                                        <Typography variant="h5">
                                            LineaETH
                                        </Typography>
                                    </Stack>
                                </Stack>

                                <CustomTextFieldLabel disabled
                                    value="https://goerli.lineascan.build"
                                    label="Block explorer URL (Optional)"
                                    onChange={() => { }}
                                />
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

const NetworkItem = styled(Stack)<{ active?: any, chainid?: any }>(({ theme, active = "", chainid = "" }) => ({
    gap: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",

    ".chain_avatar_container": {
        width: 25,
        height: 25,
        borderRadius: 50,
        backgroundColor: chainColors[chainid] || theme.palette.common.primaryBorder,

        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",

        h6: {
            color: theme.palette.common.white,
        },

        img: {
            width: "100%",
            height: "100%",
            borderRadius: 50,
        },
    },

    h5: {
        opacity: !!active ? 1 : 0.5,
        color: theme.palette.common.black,
    },

    'svg:nth-of-type(1)': {
        visibility: active ? "visible" : "hidden",
    }
}))