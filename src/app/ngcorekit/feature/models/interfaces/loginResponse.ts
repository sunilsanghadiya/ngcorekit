import { ApiResponse } from "src/app/ngcorekit/core/models/interfaces/apiresponse";

export interface LoginResponse extends ApiResponse<LoginResponse> {
    email: string;
    isUserVerified: boolean;
    roleId: number;
    accessToken: string;
}