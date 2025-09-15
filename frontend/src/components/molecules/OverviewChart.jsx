import React, { useMemo } from 'react';
import { ResponsiveLine } from '@nivo/line';
import { useTheme } from '@mui/material';
import { useGetSalesQuery } from '@store/services/api';
import Loader from '@components/atoms/loader/Loader';

const OverviewChart = ({ view, isDashboard = false }) => {
    const theme = useTheme();
    const { data, isLoading } = useGetSalesQuery();
    const sales = data?.data.overallState;

    const [totalSalesLine, totalUnitsLine] = useMemo(() => {
        if (!sales) return [null, null];
        const { monthlyData } = sales;

        const totalSalesLine = {
            id: "totalSales",
            color: theme.palette.secondary.main,
            data: []
        };

        const totalUnitsLine = {
            id: "totalUnits",
            color: theme.palette.secondary[600],
            data: []
        };

        Object.values(monthlyData).reduce((acc, { month, totalSales, totalUnits }) => {
            const curSales = acc.sales + (totalSales || 0);
            const curUnits = acc.units + (totalUnits || 0);

            if (month) {
                totalSalesLine.data.push({ x: month, y: curSales });
                totalUnitsLine.data.push({ x: month, y: curUnits });
            }

            return { sales: curSales, units: curUnits };
        }, { sales: 0, units: 0 });

        return [totalSalesLine, totalUnitsLine];
    }, [sales, theme]);

    if (!data || isLoading) return <Loader />;

    return (
        <ResponsiveLine
            data={view === "sales" ? [totalSalesLine] : [totalUnitsLine]}
            theme={{
                axis: {
                    domain: { line: { stroke: theme.palette.secondary[200] } },
                    legend: { text: { fill: theme.palette.secondary[200] } },
                    ticks: {
                        line: { stroke: theme.palette.secondary[200], strokeWidth: 1 },
                        text: { fill: theme.palette.secondary[200] },
                    },
                },
                legends: { text: { fill: theme.palette.secondary[200] } },
                tooltip: { container: { color: theme.palette.primary.main } },
            }}
            margin={{ top: 20, right: 50, bottom: 50, left: 90 }}
            yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
            yFormat=" >-.2f"
            axisBottom={{
                legend: isDashboard ? "" : "month", legendOffset: 36, format: (v) => {
                    if (isDashboard) return v.slice(0.3);
                    return v
                },
            }}
            axisLeft={{ legend: isDashboard ? "" : `Total ${view === 'sales' ? "Revenue" : "Units"} for year`, legendOffset: -60 }}
            pointSize={10}
            pointColor={{ theme: 'background' }}
            pointBorderWidth={2}
            pointBorderColor={{ from: 'seriesColor' }}
            pointLabelYOffset={-12}
            enableArea={true}
            enableTouchCrosshair={true}
            useMesh={true}
            legends={!isDashboard ? [
                {
                    anchor: 'bottom-right',
                    direction: 'column',
                    translateX: 100,
                    itemWidth: 80,
                    itemHeight: 22,
                    symbolShape: 'circle',
                },
            ] : undefined}
        />
    );
};

export default OverviewChart;
