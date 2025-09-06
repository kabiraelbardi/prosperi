import * as React from "react";
import dynamic from 'next/dynamic'
    
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });


function PILearningPlaneChart({months}) {

    return (
        <ReactApexChart
            series={[
                {
                name: "Learning Plan",
                data: [25, 55, 75, 95],
                },
            ]}
            type="bar"
            options={{
                chart: {
                    height: 600,
                    type: "bar",
                    toolbar: {
                        show: false,
                    },
                },
                tooltip: {
                    enabled: false,
                },
                xaxis: {
                    type: "String",
                    categories: [...months],
                },
                colors: ["#c73d23", "#fec463", "#b0d995", "#7abf4b"],
                plotOptions: {
                bar: {
                    columnWidth: "70%",
                    distributed: true,
                },
                },
                dataLabels: {
                    enabled: false,
                },
                yaxis: {
                    min: 0,
                    max: 100,
                    tickAmount: 2,
                    labels: {
                        formatter: function (value) {
                        return value + "%";
                        },
                    },
                },
                grid: {
                    xaxis: {
                        lines: {
                            show: false,
                        },
                    },
                    padding: {
                        left: 25,
                        right: 25,
                    },
                },
                annotations: {
                points: [
                    {
                        x: months[0],
                        y: 22,
                        marker: {
                            size: 0,
                        },
                        label: {
                            borderColor: "#40444d",
                            text: "Beginer",
                            style: {
                            color: "#fff",
                            background: "#40444d",
                            borderRadius: 10,
                            cssClass: "points_marker",
                            },
                        },
                    },
                    {
                        x: months[3],
                        y: 92,
                        marker: {
                            size: 0,
                        },
                        label: {
                            borderColor: "#40444d",
                            text: "Confident Investor",
                            style: {
                            color: "#fff",
                            background: "#40444d",
                            borderRadius: 10,
                            cssClass: "points_marker",
                            },
                        },
                    },
                ],
                },
            }}
        />
    );
};

export default PILearningPlaneChart;