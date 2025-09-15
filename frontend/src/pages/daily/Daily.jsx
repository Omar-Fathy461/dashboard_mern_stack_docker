import React, { useState, useMemo } from 'react'
import { Box, useTheme } from '@mui/material'
import Header from '@components/molecules/Header';
import { useGetSalesQuery } from '@store/services/api';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { ResponsiveLine } from '@nivo/line';
import Loader from '@components/atoms/loader/Loader';

const Daily = () => {
    const theme = useTheme();
    const [startDate, setStartDate] = useState(new Date("2021-02-01"));
    const [endDate, setEndDate] = useState(new Date("2021-03-01"));
    const { data } = useGetSalesQuery();
    const sales = data?.data.overallState;

    const [formattedData] = useMemo(() => {
        if (!data) return [];

        const { dailyData } = sales;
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

        Object.values(dailyData).forEach(({ date, totalSales, totalUnits }) => {
            const dateFormatted = new Date(date);
            if (dateFormatted >= startDate && dateFormatted <= endDate) {
                const splitDate = date.substring(date.indexOf("-") + 1);

                totalSalesLine.data = [
                    ...totalSalesLine.data,
                    { x: splitDate, y: totalSales },
                ];
                totalUnitsLine.data = [
                    ...totalUnitsLine.data,
                    { x: splitDate, y: totalUnits },
                ];
            }
        });

        const formattedData = [totalSalesLine, totalUnitsLine];
        return [formattedData];
    }, [data, startDate, endDate]); // eslint-disable-line react-hooks/exhaustive-deps


    return (
        <Box m="0.5rem 1.5rem">
            <Header title="Daily" suptitle="Chart of daily sales" />
            <Box height="75vh">
                <Box display="flex" justifyContent="flex-end" mb={2}>
                    <Box>
                        <DatePicker
                            selected={startDate}
                            onChange={(date) => setStartDate(date)}
                            selectsStart
                            startDate={startDate}
                            endDate={endDate}
                        />

                    </Box>
                    <Box>
                        <DatePicker
                            selected={endDate}
                            onChange={(date) => setEndDate(date)}
                            selectsEnd
                            startDate={startDate}
                            endDate={endDate}
                            minDate={startDate}
                        />
                    </Box>
                </Box>
                {data ? (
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
                        margin={{ top: 50, right: 50, bottom: 40, left: 60 }}
                        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
                        yFormat=" >-.2f"
                        axisBottom={{
                            legend: "Day",
                            legendOffset: 36,
                            legendPosition: "middle",
                        }}
                        axisLeft={{
                            legend: "Total",
                            legendOffset: -40,
                            legendPosition: "middle",
                        }}
                        pointSize={10}
                        pointColor={{ theme: 'background' }}
                        pointBorderWidth={2}
                        pointBorderColor={{ from: 'seriesColor' }}
                        pointLabelYOffset={-12}
                        enableArea={true}
                        enableTouchCrosshair={true}
                        useMesh={true}
                        legends={[
                            {
                                anchor: 'top-right',
                                direction: 'column',
                                translateX: 50,
                                itemWidth: 80,
                                itemHeight: 22,
                                symbolShape: 'circle',
                            }
                        ]}
                    />
                ) : <Loader />}
            </Box>
        </Box>
    );
};

export default Daily;
