import React from "react";
import { styled } from "@mui/material/styles";
import { Stack } from "@mui/material";
// import { logoImg } from "../../assets/image";
import { Header } from "./header";

interface LayoutProps {
	children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
	return (
		<LayoutWrapper>
			{/* <DeskTopHeaderWrapper>
				<img alt="" src={logoImg} />
				<Typography variant="h2">HashGuard</Typography>
			</DeskTopHeaderWrapper> */}

			<LayoutContainer>
				<Header />
				{children}
			</LayoutContainer>
		</LayoutWrapper>
	)
}

const LayoutWrapper = styled(Stack)(({ theme }) => ({
	backgroundColor: theme.palette.common.baseBg,
	minHeight: "100vh",
	width: "100%",

	display: "flex",
	flexDirection: "column",
}))

const LayoutContainer = styled(Stack)(({ theme }) => ({
	flex: 1,
	// width: "62vw",
	backgroundColor: theme.palette.common.mainBg,

	// margin: "auto",
	boxShadow: `0 2px 4px 0 ${theme.palette.common.mainShadow}`,

	// [theme.breakpoints.down("xl")]: {
	// 	width: "70vw",
	// },

	// [theme.breakpoints.down("lg")]: {
	// 	width: "80vw",
	// },

	// [theme.breakpoints.down("md")]: {
	// 	width: "85vw",
	// },

	// [theme.breakpoints.down("sm")]: {
	// 	width: "100%",
	// },
}))

// const DeskTopHeaderWrapper = styled(Stack)(({ theme }) => ({
// 	gap: 10,
// 	height: 75,
// 	display: "flex",
// 	flexDirection: "row",
// 	alignItems: "center",
// 	justifyContent: "center",

// 	h2: {
// 		fontWeight: 800,
// 		letterSpacing: 5,
// 		textTransform: "uppercase",
// 		fontFamily: "monospace",
// 	},

// 	[theme.breakpoints.down("sm")]: {
// 		display: "none",
// 	},
// }))

export { Layout };