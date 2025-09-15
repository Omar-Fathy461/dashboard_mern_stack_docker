import React, { useMemo } from 'react'
import { Box, useTheme } from '@mui/material';
import Header from '@components/molecules/Header';
import { useGetSalesQuery } from '@store/services/api';
import { ResponsiveLine } from '@nivo/line';
import Loader from '@components/atoms/loader/Loader';

const Monthly = () => {
    const theme = useTheme();
    const { data } = useGetSalesQuery();
    const sales = data?.data?.overallState;

    const formattedData = useMemo(() => {
        if (!sales || !sales.monthlyData) return [];

        const { monthlyData } = sales;
        const totalSalesLine = {
            id: "totalSales",
            color: theme.palette.secondary.main,
            data: [],
        };
        const totalUnitsLine = {
            id: "totalUnits",
            color: theme.palette.secondary[600],
            data: [],
        };

        Object.values(monthlyData).forEach(({ month, totalSales, totalUnits }) => {
            totalSalesLine.data.push({ x: String(month), y: Number(totalSales) || 0 });
            totalUnitsLine.data.push({ x: String(month), y: Number(totalUnits) || 0 });
        });

        return [totalSalesLine, totalUnitsLine];
    }, [sales, theme]);

    return (
        <Box m="0.5rem 1.5rem">
            <Header title="Monthly Sales" suptitle="Chart of Monthly Sales" />
            <Box height="75vh">
                {formattedData.length > 0 ? (
                    <ResponsiveLine
                        data={formattedData}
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
                        colors={{ datum: "color" }}
                        margin={{ top: 50, right: 50, bottom: 70, left: 60 }}
                        xScale={{ type: "point" }}
                        yScale={{ type: "linear", min: "auto", max: "auto", stacked: false }}
                        axisBottom={{
                            orient: "bottom",
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 90,
                            legend: "Month",
                            legendOffset: 60,
                            legendPosition: "middle",
                        }}
                        axisLeft={{
                            orient: "left",
                            tickSize: 5,
                            tickPadding: 5,
                            legend: "Total",
                            legendOffset: -50,
                            legendPosition: "middle",
                        }}
                        enableGridX={false}
                        enableGridY={false}
                        pointSize={10}
                        pointColor={{ theme: "background" }}
                        pointBorderWidth={2}
                        pointBorderColor={{ from: "serieColor" }}
                        pointLabelYOffset={-12}
                        useMesh={true}
                        legends={[
                            {
                                anchor: "top-right",
                                direction: "column",
                                translateX: 50,
                                itemWidth: 80,
                                itemHeight: 20,
                                symbolSize: 12,
                                symbolShape: "circle",
                            },
                        ]}
                    />
                ) : (
                    <Loader />
                )}
            </Box>
        </Box>
    );
};

export default Monthly;
