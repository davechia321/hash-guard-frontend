import { useEffect } from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import { ActiveButton } from "../components/button/customButton";
// import { KeyManager } from "../utils/keyManager";
import { UseAccounts } from "../state/accounts";
import { useGlobalContext } from "../provider";

const UnlockWallet = () => {
	const [, { dispatch }] = useGlobalContext();

	const navigate = useNavigate();
	const { loadAccounts } = UseAccounts();
	const [unlockPassword, setUnlockPassword] = useState<string>("");
	const [wrongPassword, setWrongPassword] = useState<boolean>(false);

	const onUnlock = () => {
		const loadStates = loadAccounts();
		if (!loadStates)
			navigate("/")
		else
			setWrongPassword(true);

	}

	useEffect(() => {
		const accounts = localStorage.getItem("accounts");
		if (!accounts) {
			navigate('/welcome');
		}
		if (unlockPassword !== '') {
			console.log("Hello,", unlockPassword);
			dispatch({
				type: 'unlockPassword',
				payload: unlockPassword
			})
		}
	}, [unlockPassword, dispatch, navigate])

	return (
		<UnlockWalletWrapper>
			<Stack gap={1} direction="column">
				<Typography variant="h1">
					Welcome back!
				</Typography>

				<Typography variant="h4">
					The decentralized web awaits
				</Typography>
			</Stack>

			<Stack width={350} direction="column" pt={3}>
				<TextField type="password"
					error={wrongPassword}
					variant="standard" label="Unlock Password"
					onChange={({ target }: any) => { setUnlockPassword(target.value) }}
					value={unlockPassword}
					helperText={wrongPassword && 'Unlock Password is wrong!'}
				/>
			</Stack>

			<Stack gap={1} direction="column" alignItems="center">
				<ActiveButton width={350} onClick={onUnlock}>
					<Typography variant="h5">Unlock</Typography>
				</ActiveButton>

				<Link to="/restorewallet">
					<Typography variant="h6">Forgot password?</Typography>
				</Link>
			</Stack>

			<Typography variant="h6">
				Need help? Cotact <Link to="/">HashGuard support</Link>
			</Typography>
		</UnlockWalletWrapper>
	)
}

const UnlockWalletWrapper = styled(Stack)(({ theme }) => ({
	width: "100%",
	minHeight: "100vh",

	gap: 30,
	padding: 30,
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	alignItems: "center",

	a: {
		textDecoration: "unset",
		color: theme.palette.common.primaryMain,

		h6: {
			color: theme.palette.common.primaryMain,
		}
	},

	h6: {
		fontWeight: 400,
	},

	[theme.breakpoints.down("sm")]: {
		gap: 20,
		padding: "20px 10px",
	},
}))

export { UnlockWallet };