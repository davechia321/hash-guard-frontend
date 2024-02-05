import React from "react";
import { styled } from "@mui/material/styles";

import { GlobalSpacing } from "./common";
import { SelectChain } from "../seleteChain";
import { SelectAccount } from "../selectAcount";
import { SettingMenu } from "../settingMenu";

const Header = () => {
	return (
		<HeaderWrapper>
			<SelectChain />
			<SelectAccount />
			<SettingMenu />
		</HeaderWrapper>
	)
}

const HeaderWrapper = styled(GlobalSpacing)(({ theme }) => ({
	zIndex: 55,
	minHeight: 64,
	boxShadow: `0 2px 16px 0 ${theme.palette.common.mainShadow}`,

	gap: 10,
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
}))

export { Header };