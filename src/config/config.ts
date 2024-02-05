import { ChainLists } from "./chainLists"
export const config = {
  DEBUG: true,
  ChainLists: ChainLists,
  BACKEND_URL: process.env.REACT_APP_BASE_BACKEND,
  FRONTEND_URL: process.env.REACT_APP_BASE_FRONTEND
}