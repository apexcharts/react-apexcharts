/// <reference types="react"/>
import ApexCharts, { ApexOptions } from "apexcharts";
import React from "react";
/**
 * Basic type definitions from https://apexcharts.com/docs/react-charts/#props
 */
declare module "react-apexcharts" {
  export interface Props {
    /**
     * The chart type. Accepts every type the installed ApexCharts declares.
     *
     * From ApexCharts 8.0, some types are not in its default bundle. Import
     * the type once before the first chart that uses it renders, or
     * ApexCharts throws "chart type is not registered":
     *
     * - `sunburst`: `import 'apexcharts/sunburst'`
     * - `icicle`: `import 'apexcharts/icicle'`
     * - `violin`: `import 'apexcharts/violin'`
     * - `raincloud`: `import 'apexcharts/raincloud'`
     * - `unit`, `waffle`: `import 'apexcharts/unit'`
     * - `waterfall`: `import 'apexcharts/features/waterfall'`
     * - `dumbbell`: `import 'apexcharts/features/dumbbell'`
     * - `streamgraph`: `import 'apexcharts/features/streamgraph'`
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
