import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
import CoreChart from "react-apexcharts/core";
import CoreServerChart from "react-apexcharts/core/server";
import ServerChart from "react-apexcharts/server";

declare const chartType: NonNullable<ApexOptions["chart"]>["type"];

<Chart type="sunburst" />;
<Chart type={chartType} />;
<CoreChart type={chartType} />;
ServerChart({ type: chartType });
CoreServerChart({ type: chartType });

// @ts-expect-error Chart types must be recognized by ApexCharts.
<Chart type="unknown-chart" />;
