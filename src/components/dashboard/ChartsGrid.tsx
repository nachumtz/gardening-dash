import React from 'react';
import { SalesRow } from '@/types';
import { SalesByAgentChart } from './SalesByAgentChart';
import { SalesByCategoryChart } from './SalesByCategoryChart';
import { SalesTrendChart } from './SalesTrendChart';
import { PaymentMethodChart } from './PaymentMethodChart';
import { Card, CardHeader, CardTitle, CardContent } from '../ui';

export function ChartsGrid({ data }: { data: SalesRow[] }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>מכירות לפי סוכן</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <SalesByAgentChart data={data} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>מכירות לפי קטגוריה</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <SalesByCategoryChart data={data} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>מגמת מכירות לאורך זמן</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <SalesTrendChart data={data} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>פיצול אמצעי תשלום</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <PaymentMethodChart data={data} />
                </CardContent>
            </Card>
        </div>
    );
}
