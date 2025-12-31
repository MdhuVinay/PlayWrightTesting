// tests/utils/ApiUtils.ts

import { APIRequestContext } from '@playwright/test';

export interface LoginPayload {
    userEmail: string;
    userPassword: string;
}

export interface OrderPayload {
    orders: { country: string; productOrderedId: string }[];
}

export interface CreateOrderResponse {
    token: string;
    orderId: string;
}

export class ApiUtils {
    private apiContext: APIRequestContext;
    private token: string | null = null;
    private readonly loginPayload: LoginPayload;

    constructor(apiContext: APIRequestContext, loginPayload: LoginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    private async login(): Promise<string> {
        if (this.token) return this.token;

        const response = await this.apiContext.post('/api/ecom/auth/login', {
            data: this.loginPayload,
        });

        if (!response.ok()) {
            const body = await response.text();
            throw new Error(`Login failed: ${response.status()} ${body}`);
        }

        const { token } = await response.json();
        if (!token) throw new Error('No token returned from login');

        this.token = token;
        return token;
    }

    async createOrder(orderPayload: OrderPayload): Promise<CreateOrderResponse> {
        const token = await this.login();

        const response = await this.apiContext.post('/api/ecom/order/create-order', {
            data: orderPayload,
            headers: { Authorization: token },
        });

        if (!response.ok()) {
            const body = await response.text();
            throw new Error(`Order creation failed: ${response.status()} ${body}`);
        }

        const json = await response.json();
        const orderId = json.orders?.[0];

        if (!orderId) throw new Error('Order ID missing in response');

        return { token, orderId };
    }

    getToken(): string {
        if (!this.token) throw new Error('Token not available — login first');
        return this.token;
    }
}