export interface ApiResponse<T> {
    succeeded: boolean;
    message: string;
    statusCode: number;
    data: T;
    errors: any[];
}
