import "./App.css"
import React, { lazy, Suspense, useEffect, useState } from "react"
import { Route, Routes } from "react-router-dom"
import Login from "./components/authenticationcomponents/login/Login"
import Otp from "./components/authenticationcomponents/otp/Otp"
import AppRoutes from './routes';
import SessionManager from "./auth/SessionManager"
import { NavigationProps } from "./Navigation.types"
import withRouter from "./withRouter"
import LandingComponent from "./components/landing/LandingComponent"
import Protected from "./Protected"
import CustomToast from "./components/common/customToast/CustomToast"
import MainSkeletonLoader from "./components/common/skeletonLoader/MainSkeletonLoader"

const Deals = lazy(() => import('./components/deals/Deals'));
const Wallet = lazy(() => import('./components/wallet/Wallet'));
const Setup = lazy(() => import('./components/setup/Setup'));
const Badges = lazy(() => import('./components/badges/Badges'));
const CreateDeals = lazy(() => import('./components/deals/createDeals/CreateDeals'));
const PageNotFound = lazy(() => import('./components/notfound/PageNotFound'));
const NewBadge = lazy(() => import('./components/badges/createBadges/NewBadge'));
const LinkBankAccount = lazy(() => import('./components/wallet/LinkBankAccount'));
const CustomBadgeImage = lazy(() => import('./components/badges/customBadgeImage/CustomBadgeImage'));
const CoreLayout = lazy(() => import('./components/common/coreLayout/CoreLayout'));


interface IProps {
  router: NavigationProps
}

function App(props: IProps) {
  const path = props.router.location.pathname
  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(
    SessionManager.shared().isLoggedIn()
  )

  const checkUserToken = () => {
    setIsLoggedIn(SessionManager.shared().isLoggedIn())
  }

  useEffect((): void => {
    setIsLoggedIn(SessionManager.shared().isLoggedIn())
  }, [])

  useEffect(() => {
    checkUserToken()
  }, [isLoggedIn])

  const handleInitialDataLoadSuccess = () => {
    setIsLoggedIn(SessionManager.shared().isLoggedIn())
    setIsInitialDataLoaded(true)
  }

  const handleInitialDataLoadFailure = () => { }

  const handleOnLoginSuccess = () => {
    setIsLoggedIn(SessionManager.shared().isLoggedIn())
  }

  const handleOnLogoutSuccess = () => {
    setIsLoggedIn(SessionManager.shared().isLoggedIn())
  }

  const unknownRoute = () => {
    return (
      <Routes>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    )
  }

  const renderRoutes = () => {
    const isRouteValid = AppRoutes.isRouteMatched(props.router.location)
    if (!isRouteValid) {
      return unknownRoute()
    }
    return appRoutes()
  }

  const elementsByPath = (path: string) => {
    switch (path) {
      case AppRoutes.WALLET:
        return <Wallet />
      case AppRoutes.DEALS:
        return <Deals />
      case AppRoutes.BADGES:
        return <Badges />
      case AppRoutes.SETUP:
        return <Setup />
      case AppRoutes.NEW_BANK_ACCOUNT:
        return <LinkBankAccount />
      case AppRoutes.CREATE_DEAL:
        return <CreateDeals />
      case AppRoutes.UPDATE_DEAL:
        return <CreateDeals />
      case AppRoutes.NEW_BADGE:
        return <NewBadge />
      case AppRoutes.EDIT_BADGE:
        return <NewBadge />
      case AppRoutes.CREATE_BADGE_IMAGE:
        return <CustomBadgeImage />
      default:
        return undefined
        break
    }
  }

  const renderElement = (path: string) => {
    return (
      <Suspense fallback={<MainSkeletonLoader />}>
        <Protected isLoggedIn={isLoggedIn} path={path}>
          <CoreLayout path={path} onLogoutSuccess={handleOnLogoutSuccess}>
            {elementsByPath(path)}
          </CoreLayout>
        </Protected>
      </Suspense>
    )
  }

  const appRoutes = () => {
    return (
      <Routes>
        <Route
          path={AppRoutes.ROOT}
          element={
            <Protected isLoggedIn={isLoggedIn} path={AppRoutes.ROOT}>
              <Login />
            </Protected>
          }
        />
        <Route
          path={AppRoutes.OTP}
          element={
            <Protected isLoggedIn={isLoggedIn} path={AppRoutes.OTP}>
              <Otp onLoginSuccess={handleOnLoginSuccess} />
            </Protected>
          }
        />
        <Route
          path={AppRoutes.WALLET}
          element={
            renderElement(AppRoutes.WALLET)
          }
        />
        <Route
          path={AppRoutes.DEALS}
          element={
            renderElement(AppRoutes.DEALS)
          }
        />

        <Route
          path={AppRoutes.BADGES}
          element={
            renderElement(AppRoutes.BADGES)
          }
        />
        <Route
          path={AppRoutes.NEW_BANK_ACCOUNT}
          element={
            renderElement(AppRoutes.NEW_BANK_ACCOUNT)
          }
        />
        <Route
          path={AppRoutes.SETUP}
          element={
            renderElement(AppRoutes.SETUP)
          }
        />

        <Route
          path={AppRoutes.CREATE_DEAL}
          element={
            renderElement(AppRoutes.CREATE_DEAL)
          }
        />

        <Route
          path={AppRoutes.UPDATE_DEAL}
          element={
            renderElement(AppRoutes.UPDATE_DEAL)
          }
        />

        <Route
          path={AppRoutes.NEW_BADGE}
          element={
            renderElement(AppRoutes.NEW_BADGE)
          }
        />

        <Route
          path={AppRoutes.EDIT_BADGE}
          element={
            renderElement(AppRoutes.EDIT_BADGE)
          }
        />

        <Route
          path={AppRoutes.CREATE_BADGE_IMAGE}
          element={
            renderElement(AppRoutes.CREATE_BADGE_IMAGE)
          }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    )
  }

  return (
    <div className="App">
      {isInitialDataLoaded ? (
        renderRoutes()
      ) : (
        <LandingComponent
          onInitialDataLoadSuccess={handleInitialDataLoadSuccess}
          onInitialDataLoadingFailure={handleInitialDataLoadFailure}
        />
      )}
      <CustomToast />
    </div>
  )
}

export default withRouter(App)
