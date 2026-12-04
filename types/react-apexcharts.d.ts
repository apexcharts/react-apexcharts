/// <reference types="react"/>
import ApexCharts, { ApexOptions } from "apexcharts";
import React from "react";
/**
 * Basic type definitions from https://apexcharts.com/docs/react-charts/#props
 */
declare module "react-apexcharts" {
  export interface Props {
    type?: NonNullable<ApexOptions["chart"]>["type"];
    series?: ApexOptions["series"];
    width?: string | number;
    height?: string | number;
    options?: ApexOptions;
    chartRef?: React.RefObject<ApexCharts | null>;
    ref?: never;
    [key: string]: any;
  }
  export default function ReactApexChart(props: Props): React.ReactElement;
}
