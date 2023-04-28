/// <reference types="react-scripts" />
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: "development" | "production" | "test";
    PUBLIC_URL: string;
    REACT_APP_VERSION: string;
    REACT_APP_API_BASE_URL: string;
    REACT_APP_GRAPH_QL_URL: string;
    REACT_APP_DISPENSARY_INFO_URL: string;
    REACT_APP_DEBUG_MODE_ENABLED: string;
    REACT_APP_MOBILE_APP_DEEPLINK: string;
  }
}
