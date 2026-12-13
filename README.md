<p align="center"><img alt="React-ApexCharts" src="https://apexcharts.com/media/react-apexcharts.png"></p>

<p align="center">
  <a href="https://travis-ci.com/apexcharts/react-apexcharts"><img src="https://api.travis-ci.com/apexcharts/react-apexcharts.svg?branch=master" alt="build" /></a>
  <a href="https://www.npmjs.com/package/react-apexcharts"><img src="https://img.shields.io/npm/v/react-apexcharts.svg" alt="ver"></a>
</p>

<p align="center">
  <a href="https://twitter.com/intent/tweet?text=React-ApexCharts%20A%20React.js%20Chart%20library%20built%20on%20ApexCharts.js&url=https://www.apexcharts.com&hashtags=javascript,charts,react.js,react,apexcharts"><img alt="Share React-ApexCharts on Twitter" src="https://img.shields.io/twitter/url/http/shields.io.svg?style=social"> </a>
</p>

<p align="center">React.js wrapper for <a href="https://github.com/apexcharts/apexcharts.js">ApexCharts</a> to build interactive visualizations in react.</p>

<p align="center"><a href="https://apexcharts.com/react-chart-demos/"><img alt="Explore React chart demos" src="https://apexcharts.com/media/apexcharts-banner.png"></a></p>


## Download and Installation

##### Installing via npm

```bash
npm install react-apexcharts apexcharts
```

## Usage

### Client-Side Usage (Traditional)

```js
import Chart from 'react-apexcharts'
```

To create a basic bar chart with minimal configuration, write as follows:
```javascript
class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      options: {
        chart: {
          id: 'apexchart-example'
        },
        xaxis: {
          categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999]
        }
      },
      series: [{
        name: 'series-1',
        data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
      }]
    }
  }
  render() {
    return (
      <Chart options={this.state.options} series={this.state.series} type="bar" width={500} height={320} />
    )
  }
}
```

This will render the following chart
<p align="center"><a href="https://apexcharts.com/javascript-chart-demos/column-charts/"><img alt="View column chart examples" src="https://apexcharts.com/media/first-bar-chart.svg"></a></p>

### How do I update the chart?
Simple! Just change the `series` or any `option` and it will automatically re-render the chart.
<p align="center"><a href="https://codesandbox.io/s/mzzq3yqjqj"><img alt="Try updating chart data in CodeSandbox" src="https://apexcharts.com/media/react-chart-updation.gif"></a></p>

View this example on <a href="https://codesandbox.io/s/mzzq3yqjqj">codesandbox</a>

### Server-Side Rendering (SSR) with Next.js App Router

**New in v2.0.0**: react-apexcharts now supports Server-Side Rendering with Next.js 13+ App Router using ApexCharts v5.5.0+.

#### Server Component (RSC)

Render charts on the server for faster initial page loads:

```tsx
import Chart from 'react-apexcharts/server'

export default async function DashboardPage() {
  const series = [{
    name: 'series-1',
    data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
  }]

  const options = {
    chart: { id: 'apexchart-example' },
    xaxis: { categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999] }
  }

  return (
    <Chart
      type="bar"
      series={series}
      options={options}
      width={500}
      height={320}
    />
  )
}
```

#### With Client-Side Hydration

For interactive charts, combine server rendering with client-side hydration:

```tsx
// app/dashboard/page.tsx (Server Component)
import Chart from 'react-apexcharts/server'
import ChartHydrate from './ChartHydrate'

export default async function DashboardPage() {
  const series = [{ data: [30, 40, 35, 50, 49, 60, 70] }]
  const options = { chart: { type: 'bar' }, xaxis: { categories: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] } }

  return (
    <div>
      <Chart type="bar" series={series} options={options} width={500} height={300} />
      <ChartHydrate />
    </div>
  )
}
```

```tsx
// app/dashboard/ChartHydrate.tsx (Client Component)
'use client'
import Hydrate from 'react-apexcharts/hydrate'

export default function ChartHydrate() {
  return (
    <Hydrate
      className="my-chart"
      clientOptions={{
        chart: {
          animations: {
            enabled: true,
            speed: 800
          }
        }
      }}
    />
  )
}
```

#### Client-Only Usage in Next.js

For client-only rendering (same as before):

```tsx
'use client'
import Chart from 'react-apexcharts'

export default function ClientChart() {
  const options = {
    chart: { id: 'apexchart-example' },
    xaxis: { categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999] }
  }

  const series = [{
    name: 'series-1',
    data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
  }]

  return <Chart type="bar" series={series} options={options} />
}
```

**Important:** While updating the options, make sure to update the outermost property even when you need to update the nested property.

✅ Do this
```javascript
this.setState({
  options: {
    ...this.state.options,
    xaxis: {
      ...this.state.options.xaxis,
      categories: ['X1', 'X2', 'X3']
    }
  }
})
```

❌ Not this
```javascript
this.setState({
  options.xaxis.categories: ['X1', 'X2', 'X3']
})
```


### Tree-Shaking (Smaller Bundles)

**New in v2.1.0**: Use the `/core` export to reduce your bundle size by only importing the chart types and features you actually use. This requires `apexcharts >=5.10.1`.

```js
// Instead of:
import Chart from 'react-apexcharts'

// Use the core variant:
import Chart from 'react-apexcharts/core'

// Then manually register only what you need:
import 'apexcharts/bar'                  // bar / column chart type
import 'apexcharts/line'                 // line / area / scatter chart type
import 'apexcharts/features/legend'      // legend feature
import 'apexcharts/features/annotations' // annotations feature
// ... etc.
```

Full example:

```jsx
import Chart from 'react-apexcharts/core'
import 'apexcharts/bar'
import 'apexcharts/features/legend'

export default function BarChart() {
  const series = [{ name: 'Sales', data: [30, 40, 35, 50, 49, 60, 70, 91, 125] }]
  const options = {
    chart: { id: 'bar-chart' },
    xaxis: { categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999] }
  }

  return <Chart type="bar" series={series} options={options} width={500} height={320} />
}
```

The core variant also has SSR and hydration counterparts:

```js
import Chart from 'react-apexcharts/core/server'   // Server Component (async)
import Hydrate from 'react-apexcharts/core/hydrate' // Client hydration
```

> **Note for Vite users:** Add `resolve: { dedupe: ['apexcharts'] }` to your `vite.config.js` to prevent Vite from loading two separate ApexCharts instances when mixing imports.

### Chart types that need their own import

From ApexCharts 8.0, these chart types are not in its default bundle, so `react-apexcharts` can't draw them until you import them:

| `type` | Import |
| --- | --- |
| `sunburst` | `import 'apexcharts/sunburst'` |
| `icicle` | `import 'apexcharts/icicle'` |
| `violin` | `import 'apexcharts/violin'` |
| `raincloud` | `import 'apexcharts/raincloud'` |
| `unit`, `waffle` | `import 'apexcharts/unit'` |
| `waterfall` | `import 'apexcharts/features/waterfall'` |
| `dumbbell` | `import 'apexcharts/features/dumbbell'` |
| `streamgraph` | `import 'apexcharts/features/streamgraph'` |

Import the type once, before the first chart that uses it renders:

```jsx
import Chart from 'react-apexcharts'
import 'apexcharts/sunburst'

export default function Sunburst({ series, options }) {
  return <Chart type="sunburst" series={series} options={options} />
}
```

Without the import, ApexCharts throws `chart type "sunburst" is not registered`, and `react-apexcharts/server` renders its error fallback instead of the chart. TypeScript won't flag it, because the `type` prop accepts every type your ApexCharts version declares.

With server rendering and hydration, add the import in both places: the server component that renders the chart and the client component that renders `Hydrate`. With `react-apexcharts/core`, every chart type needs an import, these included.

### Using with Ignite UI

From ApexCharts 8.8.0, charts can follow the Ignite UI theme on the page: its palette, text, gridlines, tooltips, font and light or dark variant. Import the add-on once, anywhere in your app, before the first chart renders. It is free and needs no license key.

```js
import 'apexcharts/features/ignite-ui'
```

It works with `react-apexcharts` and `react-apexcharts/core` alike. On a page that loads ApexCharts with a script tag, load `dist/features/ignite-ui.js` after `apexcharts.js` instead. Without the add-on the `--ig-*` tokens are ignored, with no error.

To turn it off for one chart:

```js
const options = {
  theme: { designSystem: false } // ignore the Ignite UI theme, keep the --apx-* tokens
  // theme: { tokens: false }    // ignore the --apx-* tokens and the Ignite UI theme
}
```

The Ignite UI theme ranks below everything you set:

```
explicit options  >  the chart's own CSS variables  >  --apx-* tokens  >  a named theme or palette  >  --ig-* tokens  >  defaults
```

Tokens are read on every render. After swapping the theme stylesheet at runtime, call `refreshTokens()` on the chart instance once the new stylesheet has loaded:

```jsx
const chartRef = useRef(null)

// call from the new stylesheet's load handler
function onThemeLoaded() {
  chartRef.current?.refreshTokens()
}

return <Chart chartRef={chartRef} type="bar" series={series} options={options} />
```

`ApexCharts.exec('<chart id>', 'refreshTokens')` reaches it by chart id as well.

The theme names its font but does not load it, so include the font's stylesheet on the page, as the Ignite UI setup already asks; the chart re-measures once the font has loaded.

With `chart.injectStyleSheet: false` in the light DOM (for example under a strict CSP), link `apexcharts/dist/apexcharts-ignite-ui.css` after `apexcharts.css`, or tooltips and menus keep their default colors.

## Props


| Prop        | Type           | Description  |
| ------------- |-------------| -----|
| **series** | `Array` | The series is a set of data. To know more about the format of the data, checkout [Series docs](https://apexcharts.com/docs/series/) on the website. |
| **type** | `String`  | Any chart type your ApexCharts version supports, such as `line`, `area`, `bar`, `pie`, `donut` or `heatmap`. Some types need their own import, see [Chart types that need their own import](#chart-types-that-need-their-own-import) |
| **width** | `Number or String`  | Possible values for width can be `100%`, `400px` or `400` (by default is `100%`) |
| **height** | `Number or String` | Possible values for height can be `100%`, `300px` or `300` (by default is `auto`) |
| **options** | `Object` | The configuration object, see options on [API (Reference)](https://apexcharts.com/docs/options/chart/type/) |
| **chartRef** | `React.RefObject` | Pass a ref to get access to the underlying ApexCharts instance for imperative API calls |

## How to call methods of ApexCharts programmatically?
Sometimes, you may want to call other methods of the core ApexCharts library, and you can do so on `ApexCharts` global variable directly

Example
```js
ApexCharts.exec('reactchart-example', 'updateSeries', [{
  data: [40, 55, 65, 11, 23, 44, 54, 33]
}])
```
More info on the `.exec()` method can be found <a href="https://apexcharts.com/docs/methods/#exec">here</a>

All other methods of ApexCharts can be called this way

## What's included

The published package includes the following files.

```
react-apexcharts/
├── dist/
│   ├── react-apexcharts.cjs.js          # CommonJS (default import)
│   ├── react-apexcharts.esm.js          # ES Module (default import)
│   ├── react-apexcharts.iife.min.js     # IIFE for browser <script> tags
│   ├── react-apexcharts.min.js          # CommonJS (backward compat alias)
│   ├── react-apexcharts-server.esm.js   # react-apexcharts/server
│   ├── react-apexcharts-hydrate.esm.js  # react-apexcharts/hydrate
│   ├── react-apexcharts-core.cjs.js     # react-apexcharts/core (CJS)
│   ├── react-apexcharts-core.esm.js     # react-apexcharts/core (ESM)
│   ├── react-apexcharts-core-server.esm.js   # react-apexcharts/core/server
│   └── react-apexcharts-core-hydrate.esm.js  # react-apexcharts/core/hydrate
└── types/
    ├── react-apexcharts.d.ts
    ├── react-apexcharts-server.d.ts
    ├── react-apexcharts-hydrate.d.ts
    ├── react-apexcharts-core.d.ts
    ├── react-apexcharts-core-server.d.ts
    └── react-apexcharts-core-hydrate.d.ts
```

## Development

#### Install dependencies

```bash
npm install
```

## Running the example

Basic example including update is included to show how to get started using ApexCharts with React easily.

To run the examples,
```bash
cd example
npm install
npm run start
```

#### Bundling

##### To build

```bash
npm run build
```

## License

ApexCharts is offered under a **dual-license model** to support individuals, startups, and commercial products of all sizes.
Read full license agreements here: [https://apexcharts.com/license](https://apexcharts.com/license)
