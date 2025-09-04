import { IEnvironment } from "./IEnvironment.interface";

export const Environment: IEnvironment = {
    isProduction: false,
    // apiUrl: 'https://jsonplaceholder.typicode.com',
    apiUrl: 'https://localhost:7110/api',
    secretKeyLocalStorage: 'abc3sdSDwd535bfgghDFDFDF64tgehgf',
    routeEncryptionKey: 'my_secret_key_For_Route_encryption_inDEV',
    clientBaseUrl: 'http://localhost:4200',
    key: 'fdhjdskfhdsjfhjksdhfjdsf((((857384thjdfhdsgfj',
    iv: 'sdfkhsru3weyrufsdgerutyer7utyerd',
    accessToken: 'accessToken'
}