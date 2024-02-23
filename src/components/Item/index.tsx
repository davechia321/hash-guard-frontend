import { styled, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface IItem {
    img: string
    chainImg: string
    networkName: string
    balance: number
    currencySymbol: string
    address?: string
}

export const Item = ({ img, chainImg, networkName, balance, currencySymbol, address }: IItem) => {
    const navigate = useNavigate();
    const handleSend = () => {
        navigate(`/asset/${address ? address : currencySymbol}`);
    }
    return (
        <TokenItem onClick={handleSend}>
            <TokenAvatarContainer symbol="ETH">
                {img !== "" && img ?
                    <Stack className="token_container">
                        <img alt="" src={img} className="token_img" />
                        <img alt="" src={img} className="mm_avatar_token_img" />
                    </Stack> :
                    <Stack className="token_container" justifyContent='center' alignItems='center' >
                        <Typography variant='h4' >{currencySymbol.slice(0, 1)}</Typography>
                    </Stack>
                }
                {img && img !== '' ?
                    <img alt="" src={chainImg} className="chain_img" /> :
                    <Stack className="chain_img" justifyContent='center' alignItems='center' >
                        <Typography variant='h4' >{networkName.slice(0, 1)}</Typography>
                    </Stack>
                }
            </TokenAvatarContainer>

            <Stack gap={0.5} direction="column">
                <Typography variant="h5" component="h4">
                    {currencySymbol}
                </Typography>
                <Typography variant="h5">
                    {balance && balance > 0 ? balance.toFixed(8) : 0} {currencySymbol}
                </Typography>
            </Stack>
        </TokenItem >
    )
}

const TokenItem = styled(Stack)(({ theme }) => ({
    gap: 15,
    display: "flex",
    flexDirection: "row",
    padding: "10px 20px",
    cursor: "pointer",

    h4: {
        fontWeight: 500,
    },

    '&:hover': {
        backgroundColor: theme.palette.common.primaryDark,
    },
}))

const TokenAvatarContainer = styled(Stack)<{ symbol?: string }>(({ theme, symbol = "" }) => ({
    position: "relative",

    img: {
        borderRadius: 50,
    },

    '.token_container': {
        width: 35,
        height: 35,
        padding: 6,
        position: "relative",
        overflow: "hidden",
        borderRadius: 50,
        backgroundColor: theme.palette.common.primaryBorder,

        '.mm_avatar_token_img': {
            position: "absolute",
            filter: 'blur(20px)',
        },

        '.token_img': {
            width: "100%",
            height: "100%",
        },
    },

    '.chain_img': {
        width: 17,
        height: 17,
        position: "absolute",
        top: "14%", right: "14%",
        transform: "scale(1) translate(50%, -50%)",
        transformOrigin: "100% 0%",
    }
}))