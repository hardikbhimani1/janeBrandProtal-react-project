import { Location, NavigateFunction, Params } from "react-router-dom";

export type NavigationParams = {
    router: NavigationProps
    toBeReplaced?: boolean
    id?: number
    stepId?: number
}

export type NavigationProps = {
    location: Location
    navigate: NavigateFunction
    params: Readonly<Params<string>>
}

export type NavigationState = {
    isFromShopAll?: boolean
    scrollToTop?: boolean
    username?:string
    password?:string
}

export type NavStateNewBadge = {
    stepId: string
}

export type NavStateSetup = {
    panel: number
}