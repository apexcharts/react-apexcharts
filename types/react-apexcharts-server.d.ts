/// <reference types="react"/>
import { ApexOptions } from "apexcharts";
import React from "react";

/**
 * Type definitions for react-apexcharts/server
 * Server Component for rendering charts in Next.js App Router
 */
declare module "react-apexcharts/server" {
  export interface ServerChartProps {
    /**
     * The chart type. Accepts every type the installed ApexCharts declares.
     *
     * From ApexCharts 8.0, some types are not in its default bundle. Import
     * the type in the server component, or the chart renders its error
     * fallback. A client component that hydrates the chart needs the same
     * import:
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
    className?: string;
    [key: string]: any;
  }

  export default function ReactApexChartsServer(
    props: ServerChartProps
  ): Promise<React.ReactElement>;
}
