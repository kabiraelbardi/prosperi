import * as React from "react";
import dynamic from 'next/dynamic'
    
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

function PIPotentialChart() {
    return ( 
        <ReactApexChart
            series={[
                {
                name: "Readiness Score",
                data: [8.7, 8.5, 6.7, 5],
                },
            ]}
            type="bar"
            options={{
                chart: {
                type: "bar",
                height: 350,
                toolbar: {
                    show: false,
                },
                },
                tooltip: {
                enabled: false,
                },
                xaxis: {
                    type: "String",
                    categories: [
                        ["Mindset", "Stock investor"],
                        ["Motivation", "High"],
                        ["Income", "Fit for investing"],
                        ["Knowledge", "Beginer"],
                    ],
                    labels: {
                        formatter: function (value) {
                            return `${value[0]}`;
                        },
                        rotate: 0,
                    },
                },
                colors: ["#FFF600", "#FFF600", "#ff2d00", "#ff2d00"],
                plotOptions: {
                    bar: {
                        columnWidth: "32%",
                        endingShape: "rounded",
                        distributed: true,
                        dataLabels: {
                            position: "top",
                        },
                    },
                },
                dataLabels: {
                    enabled: true,
                    formatter: function (val) {
                        return val + "/10";
                    },
                offsetY: -25,
                style: {
                    fontSize: "15px",
                    fontWeight: "bold",
                    colors: ["#b2d48c", "#b2d48c", "#bc726a", "#bc726a"],
                },
                },
                fill: {
                type: "gradient",
                gradient: {
                    shadeIntensity: 0.8,
                    opacityFrom: 0.9,
                    opacityTo: 1,
                    type: "vertical",
                    colorFrom: "#FFF600",
                    colorStops: [
                    {
                        offset: 0,
                        color: "#EB656F",
                        opacity: 1,
                    },
                    {
                        offset: 20,
                        color: "#FAD375",
                        opacity: 1,
                    },
                    {
                        offset: 60,
                        color: "#61DBC3",
                        opacity: 1,
                    },
                    {
                        offset: 100,
                        color: "#95DA74",
                        opacity: 1,
                    },
                    ],
                },
                },
                yaxis: {
                min: 4,
                max: 9,
                tickAmount: 4,
                show: false,
                },
                grid: {
                    yaxis: {
                        lines: {
                        show: false,
                        },
                    },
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
                yaxis: [
                    {
                    y: 8,
                    borderColor: "#00E396",
                    label: {
                        borderColor: "transparent",
                        style: {
                        fontWeight: "bold",
                        fontSize: "15px",
                        color: "#808084",
                        },
                        text: "8",
                    },
                    },
                ],
                },
            }}
        />
    );
}

export default PIPotentialChart;