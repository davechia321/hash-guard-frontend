import React from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import { CustomTextField } from "../components/input/customTextField";
import { ActiveButton } from "../components/button/customButton";

const UnlockWallet = () => {
	const navigate = useNavigate();
	const [password, setPassword] = useState("");

	const onUnlock = () => {
		navigate("/")
	}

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
				<CustomTextField type="password"
					variant="standard" label="Password"
					onChange={({ target }: any) => { setPassword(target.value) }}
					value={password}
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