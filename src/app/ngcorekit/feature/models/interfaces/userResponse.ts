import { ApiResponse } from "../../../core/models/interfaces/apiresponse";

export interface UserResponse extends ApiResponse<UserResponse> {
    username: string;
}