import * as React from "react";
import dynamic from 'next/dynamic'
    
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

function PIWaitingForYouChart() {

    return (
        <ReactApexChart
            series={[
                {
                name: "Investment Skills",
                data: [1, 19, 21, 40],
                },
            ]}
            options={{
                chart: {
                height: 350,
                type: "line",
                toolbar: {
                    show: false,
                },
                },
                grid: {
                padding: {
                    left: 26,
                    right: 25,
                },
                },
                tooltip: {
                enabled: false,
                },
                stroke: {
                width: 10,
                curve: "smooth",
                },
                xaxis: {
                    type: "String",
                    categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
                },
                fill: {
                type: "gradient",
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.7,
                    opacityTo: 0.9,
                    colorStops: [
                    {
                        offset: 0,
                        color: "#ff2d00",
                        opacity: 1,
                    },
                    {
                        offset: 20,
                        color: "#ff6700",
                        opacity: 1,
                    },
                    {
                        offset: 60,
                        color: "#ffbb00",
                        opacity: 1,
                    },
                    {
                        offset: 80,
                        color: "#e7d800",
                        opacity: 1,
                    },
                    {
                        offset: 100,
                        color: "#28bc2a",
                        opacity: 1,
                    },
                    ],
                },
                },
                yaxis: {
                min: -5,
                max: 50,
                show: false,
                },
                markers: {
                size: 10,
                discrete: [
                    {
                    seriesIndex: 0,
                    dataPointIndex: 0,
                    fillColor: "#fff",
                    strokeColor: "#c63d23",
                    size: 10,
                    shape: "circle",
                    },
                    {
                    seriesIndex: 0,
                    dataPointIndex: 1,
                    fillColor: "#fff",
                    strokeColor: "#c63d23",
                    size: 0,
                    },
                    {
                    seriesIndex: 0,
                    dataPointIndex: 2,
                    fillColor: "#fff",
                    strokeColor: "#c63d23",
                    size: 0,
                    },
                    {
                    seriesIndex: 0,
                    dataPointIndex: 3,
                    fillColor: "#fff",
                    strokeColor: "#7abf4c",
                    size: 10,
                    shape: "circle",
                    },
                ],
                },
                annotations: {
                xaxis: [
                    {
                    x: 1,
                    borderColor: "#c4c7cc",
                    },
                    {
                    x: 4,
                    borderColor: "#c4c7cc",
                    },
                ],
                points: [
                    {
                    x: 1,
                    y: 1,
                    marker: {
                        size: 4,
                        fillColor: "#c63d23",
                        strokeColor: "#c63d23",
                    },
                    label: {
                        borderColor: "#40444d",
                        text: "Now",
                        style: {
                        color: "#fff",
                        background: "#40444d",
                        borderRadius: 10,
                        cssClass: "points_marker",
                        },
                    },
                    },
                    {
                    x: 4,
                    y: 40,
                    marker: {
                        size: 4,
                        fillColor: "#7abf4c",
                        strokeColor: "#7abf4c",
                    },
                    label: {
                        borderColor: "#40444d",
                        text: "After 4 weeks",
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

export default PIWaitingForYouChart;