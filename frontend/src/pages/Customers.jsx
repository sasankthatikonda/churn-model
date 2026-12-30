
import useChurnStore from "../store/churnStore";
import PredictionTable from "../components/dashboard/PredictionTable";

const Customers = () => {
  const { data } = useChurnStore();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Customers
        </h2>

        <p className="text-slate-500">
          View customer churn predictions.
        </p>
      </div>

      <PredictionTable customers={data?.customers || []} />
    </div>
  );
};

export default Customers;
