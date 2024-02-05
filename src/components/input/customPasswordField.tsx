import { Stack, Typography, colors } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { CustomTextField } from "./customTextField";

interface PasswordFieldProps {
	label: string
	value: string
	onChange: any
	password?: string
	confirmPass?: boolean
	[key: string]: any
}

interface PasswordStrengthProps {
	strength: number
}

function getStrength(password: string) {
	// Define criteria for password strength
	const minLength = 8;

	// Regular expressions for character types
	const upperCaseRegex = /[A-Z]/g;
	const lowerCaseRegex = /[a-z]/g;
	const numbersRegex = /[0-9]/g;
	const specialCharsRegex = /[^A-Za-z0-9]/g;

	// Check character types
	const upperCaseCount = (password.match(upperCaseRegex) || []).length;
	const lowerCaseCount = (password.match(lowerCaseRegex) || []).length;
	const numbersCount = (password.match(numbersRegex) || []).length;
	const specialCharsCount = (password.match(specialCharsRegex) || []).length;

	const strongType = upperCaseCount && lowerCaseCount && numbersCount && specialCharsCount;
	const averageType = upperCaseCount && lowerCaseCount;
	const notLongEnough = password.length < minLength;
	const weakType = password.length < 5;

	if (strongType) return 3;
	if (averageType) return 2;
	if (weakType) return 0;
	if (notLongEnough) return 1;

	return 0;
}

const strengthColors = [
	{
		title: "Weak",
		color: colors.red[600],
		description: "A strong password can improve the security of your wallet should your device be stolen or compromised."
	}, {
		title: "Password not long enough",
		color: colors.red[600],
		description: "",
	}, {
		title: "Average",
		color: colors.yellow[600],
		description: "A strong password can improve the security of your wallet should your device be stolen or compromised."
	}, {
		title: "Strong",
		color: colors.green[600],
		description: "",
	}
]

const CustomPasswordField = ({ label, confirmPass = false, password = "", ...props }: PasswordFieldProps) => {
	const [strength, setStrength] = useState(0);
	const [firstLoad, setFirstLoad] = useState(true);

	useEffect(() => {
		if (!confirmPass) {
			const tempStrength = getStrength(props.value);
			if (tempStrength !== strength) setStrength(tempStrength);
			if (firstLoad && !!props.value) setFirstLoad(false);
		}
	}, [props.value, confirmPass, firstLoad, strength])


	return (
		<PasswordFieldWrapper>
			<Typography variant="h5">
				{label}
			</Typography>

			<Stack gap={0.2} direction="column">
				<CustomTextField variant="outlined" {...props} />

				{!firstLoad && (
					<Typography variant="h6">
						Password strength: <PasswordStrength strength={strength} />
					</Typography>
				)}

				{(confirmPass && !!props.value && password !== props.value) && (
					<Typography variant="h6" color={colors.red[600]}>
						Password don't match
					</Typography>
				)}
			</Stack>

			{(!firstLoad && strengthColors[strength]?.description) && (
				<Typography variant="h6">
					{strengthColors[strength]?.description}
				</Typography>
			)}
		</PasswordFieldWrapper>
	)
}

const PasswordStrength = ({ strength }: PasswordStrengthProps) => {
	return (
		<Typography variant="h6" component="span" color={strengthColors[strength].color}>
			{strengthColors[strength].title}
		</Typography>
	)
}


const PasswordFieldWrapper = styled(Stack)(({ theme }) => ({
	gap: 10,
	display: "flex",
	flexDirection: "column",
	textAlign: "start",

	h5: {
		fontWeight: 500,
	},

	h6: {
		fontWeight: 400,
	}
}))

export { CustomPasswordField };