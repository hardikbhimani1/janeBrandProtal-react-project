import { Box } from "@mui/system"
import Header from "../header/Header"
import Sidebar from "../sidebar/Sidebar"
import { ReactNode } from "react"
import AppRoutes from "../../../routes"

type PropsWithChildren<P> = P & { children?: ReactNode }

interface ICoreLayoutProps {
  path: string
  onLogoutSuccess?(): void
}

function CoreLayout(props: PropsWithChildren<ICoreLayoutProps>) {
  const { onLogoutSuccess = undefined } = props
  return (
    <Box className="coreWarpper" sx={{}}>
      <Header
        path={props.path}
        onLogoutSuccess={() => {
          if (onLogoutSuccess) {
            onLogoutSuccess()
          }
        }}
      />
      {props.path !== AppRoutes.CREATE_BADGE_IMAGE && <Sidebar />}
      {props.path !== AppRoutes.CREATE_BADGE_IMAGE ? (
        <Box
          className="contentWarpper"
          sx={{
            marginLeft: "270px",
            minHeight: "calc(100vh - 100px)",
            width: "calc(100vw - 270px)",
            background: "#FBFBFB",
            padding: "30px 40px 70px 51px",
          }}
        >
          {props.children}
        </Box>
      ) : (
        <Box
          className="contentWarpper"
          sx={{
            marginLeft: "0px",
            minHeight: "calc(100vh - 100px)",
            width: "100vw",
            background: "#FBFBFB",
            padding: "30px 0px 30px 0px",
          }}
        >
          {props.children}
        </Box>
      )}
    </Box>
  )
}
export default CoreLayout
