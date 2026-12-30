
import { Database } from "lucide-react";
import useChurnData from "../../hooks/userChurnData";

const DataSource = () => {
  const { loadExistingCSV } = useChurnData();

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <Database className="mb-4 text-green-600" size={30} />

      <h3 className="text-lg font-semibold">
        Existing Dataset
      </h3>

      <p className="my-3 text-sm text-slate-500">
        Read the CSV already available in your project.
      </p>

      <button
        onClick={loadExistingCSV}
        className="w-full rounded-lg bg-slate-900 px-4 py-3 text-white hover:bg-slate-700"
      >
        Load Existing CSV
      </button>
    </div>
  );
};

export default DataSource;
