"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type Props = {
  labels: string[];
  values: number[];
};

export default function LineChart({ labels, values }: Props) {
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Laptops per brand",
        data: values,
        borderColor: "#1976d2",
        backgroundColor: "#1976d2",
      },
    ],
  };

  return <Line data={data} />;
}