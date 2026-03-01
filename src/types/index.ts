export interface SalesRow {
    id?: string;
    Date: Date;
    Category: string;
    Product: string;
    'Sales Agent': string;
    'Payment Method': string;
    'Total Amount': number;
    Quantity: number;
}

export interface FilterState {
    dateRange: [Date | undefined, Date | undefined];
    categories: string[];
    agents: string[];
    paymentMethods: string[];
}

export interface KPIs {
    totalRevenue: number;
    totalTransactions: number;
    avgTransaction: number;
    topAgent: string;
    topAgentRevenue: number;
}

export interface AppUser {
    uid: string;
    email: string;
    role: 'admin' | 'user';
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}
