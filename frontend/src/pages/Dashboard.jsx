
import {
  Users,
  TrendingDown,
  TrendingUp,
  ChartColumn,
} from "lucide-react";

import useChurnStore from "../store/churnStore";

import StatCard from "../components/common/StatCard";
import Loader from "../components/common/Loader";
import CsvUploader from "../components/dashboard/CsvUploader";
import DataSource from "../components/dashboard/DataSource";
import PredictionTable from "../components/dashboard/PredictionTable";

const Dashboard = () => {
  const { data, loading, error, source } = useChurnStore();

  const stats = [
    {
      title: "Total Customers",
      value: data?.total_customers ?? 0,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Predicted Churn",
      value: data?.predicted_churn ?? 0,
      icon: TrendingDown,
      color: "text-red-600",
    },
    {
      title: "Predicted Staying",
      value: data?.predicted_no_churn ?? 0,
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "Churn Rate",
      value: `${data?.churn_rate ?? 0}%`,
      icon: ChartColumn,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Customer Analytics
        </h2>

        <p className="mt-1 text-slate-500">
          Monitor and predict customer churn.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <DataSource />
        <CsvUploader />
      </div>

      {loading && <Loader />}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {data && (
        <>
          <div className="text-sm text-slate-500">
            Current dataset: <strong>{source}</strong>
          </div>

          <PredictionTable customers={data.customers} />
        </>
      )}
    </div>
  );
};

export default Dashboard;
