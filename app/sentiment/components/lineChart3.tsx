"use client";

import { Chart, useChart } from "@chakra-ui/charts";
import { random } from "es-toolkit";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const months = [
  "January",
  "February",
  "March",
  "May",
  "June",
  "August",
  "October",
  "November",
  "December",
];

const initialData = months.map((month, index) => ({
  thisYear: index < 6 ? 35 + index * 3 : null,
  lastYear: 40 + index * 2,
  month,
}));

function createData() {
  let previousValue = random(10, 50);
  const nextValue = () => {
    previousValue += random(-3, 3);
    return previousValue;
  };

  return months.map((month, index) => ({
    thisYear: index < 6 ? nextValue() : null,
    lastYear: nextValue(),
    month,
  }));
}

const Demo = () => {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    setData(createData());
  }, []);

  const chart = useChart({
    data,
    series: [
      { name: "thisYear", color: "teal.solid", label: "This Year" },
      { name: "lastYear", color: "gray.emphasized", label: "Last Year" },
    ],
  });

  const latest = chart.data.findLast((item) => item.thisYear !== null);

  return (
    <Chart.Root maxH="sm" chart={chart}>
      <LineChart data={chart.data} responsive>
        <CartesianGrid stroke={chart.color("border")} vertical={false} />
        <XAxis
          axisLine={false}
          dataKey={chart.key("month")}
          tickFormatter={(value) => value.slice(0, 3)}
          stroke={chart.color("border")}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickMargin={10}
          stroke={chart.color("border")}
        />
        <Tooltip
          animationDuration={100}
          cursor={false}
          content={<Chart.Tooltip />}
        />
        <ReferenceDot
          x={latest?.month}
          y={latest?.thisYear ?? undefined}
          r={6}
          fill={chart.color("teal.solid")}
          stroke={chart.color("bg")}
        />
        <ReferenceLine
          y={110}
          stroke={chart.color("purple.fg")}
          strokeDasharray="5 5"
          label={{
            value: "Target",
            position: "top",
            fill: chart.color("purple.fg"),
            offset: 10,
          }}
        />
        <Legend content={<Chart.Legend />} />
        {chart.series.map((item) => (
          <Line
            key={item.name}
            isAnimationActive={false}
            dataKey={chart.key(item.name)}
            stroke={chart.color(item.color)}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </Chart.Root>
  );
};

export default Demo;
