export interface GatewayRequest {
    service: string;
    endpoint: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: any;
    queryParams?: Record<string, string>;
}

export interface GatewayResponse {
    statusCode: number;
    body: any;
    headers?: Record<string, string>;
}