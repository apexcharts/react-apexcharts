/// <reference types="react"/>
import ApexCharts, { ApexOptions } from "apexcharts";
import React from "react";

/**
 * Type definitions for react-apexcharts/core
 *
 * Core variant — imports from 'apexcharts/core' for tree-shaking.
 * Users must explicitly import chart types and features:
 *
 *   import ReactApexChart from 'react-apexcharts/core'
 *   import 'apexcharts/line'
 *   import 'apexcharts/features/legend'
 */
declare module "react-apexcharts/core" {
  export interface Props {
    /**
     * The chart type. Accepts every type the installed ApexCharts declares,
     * but the core variant registers none of them: import each type you use,
     * such as `import 'apexcharts/line'` or `import 'apexcharts/sunburst'`.
     */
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
