
export interface IEnvironment {
    isProduction: boolean,
    apiUrl: string,
    secretKeyLocalStorage: string,
    routeEncryptionKey: string,
    clientBaseUrl: string,
    key: string,
    iv: string,
    accessToken: string
}