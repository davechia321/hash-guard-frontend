import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Stack, Typography } from "@mui/material";
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

import { ActiveButton, OutlineButton } from "../components/button/customButton";
import { ComponentContainer, ComponentWrapper } from "../components/styles";

const OnBoarding = () => {
	const navigate = useNavigate();

	const onAgree = () => {
		navigate("/createwallet")
	}

	const onNoThanks = () => {
		navigate("/createwallet")
	}

	return (
		<ComponentWrapper>
			<ComponentContainer alignItems="center">
				<Typography variant="h1">
					Help us improve HashGuard
				</Typography>

				<Stack gap={1} direction="column">
					<Typography variant="h5">
						MetaMask would like to gather usage data to better understand how our users interact with MetaMask. This data will be used to provide the service, which includes improving the service based on your use.
					</Typography>

					<Typography variant="h5">
						MetaMask will...
					</Typography>
				</Stack>

				<Stack gap={2} direction="column" textAlign="start">
					<Stack gap={1} direction="row">
						<CheckIcon fontSize="small" color="success" />

						<Typography variant="h5">
							Always allow you to opt-out via Settings
						</Typography>
					</Stack>

					<Stack gap={1} direction="row">
						<CheckIcon fontSize="small" color="success" />

						<Typography variant="h5">
							Send anonymized click and pageview events
						</Typography>
					</Stack>

					<Stack gap={1} direction="row">
						<CloseIcon fontSize="small" color="error" />

						<Typography variant="h5">
							<Typography variant="h4" component="span" fontWeight={500}>Never</Typography> collect information we don't need to provide the service (such as keys, addresses, transaction hashes, or balances)
						</Typography>
					</Stack>

					<Stack gap={1} direction="row">
						<CloseIcon fontSize="small" color="error" />

						<Typography variant="h5">
							<Typography variant="h4" component="span" fontWeight={500}>Never</Typography>  collect your full IP address*
						</Typography>
					</Stack>

					<Stack gap={1} direction="row">
						<CloseIcon fontSize="small" color="error" />

						<Typography variant="h5">
							<Typography variant="h4" component="span" fontWeight={500}>Never</Typography> sell data. Ever!
						</Typography>
					</Stack>
				</Stack>

				<Stack gap={1.5} direction="column">
					<Typography variant="h5">
						This data is aggregated and is therefore anonymous for the purposes of General Data Protection Regulation (EU) 2016/679.
					</Typography>

					<Typography variant="h5">
						* When you use Infura as your default RPC provider in MetaMask, Infura will collect your IP address and your Ethereum wallet address when you send a transaction. We don't store this information in a way that allows our systems to associate those two pieces of data. For more information on how MetaMask and Infura interact from a data collection perspective, see our update <Link to="/">here</Link>. For more information on our privacy practices in general, see our <Link to="/">Privacy Policy here</Link>.
					</Typography>
				</Stack>


				<ActiveButton width={200} onClick={onAgree}>
					<Typography variant="h5">I agree</Typography>
				</ActiveButton>

				<OutlineButton width={200} onClick={onNoThanks}>
					<Typography variant="h5">No thanks</Typography>
				</OutlineButton>
			</ComponentContainer>
		</ComponentWrapper>
	)
}

export { OnBoarding };