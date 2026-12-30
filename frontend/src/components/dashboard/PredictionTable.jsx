
const PredictionTable = ({ customers = [] }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="border-b p-5">
        <h3 className="text-lg font-bold">
          Customer Predictions
        </h3>

        <p className="text-sm text-slate-500">
          {customers.length} customers processed
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Age</th>
              <th className="p-4">Tenure</th>
              <th className="p-4">Charges</th>
              <th className="p-4">Prediction</th>
              <th className="p-4">Probability</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {customers.map((customer, index) => (
              <tr key={index} className="hover:bg-slate-50">
                <td className="p-4">
                  {customer.customer_id || `Customer ${index + 1}`}
                </td>

                <td className="p-4">{customer.age}</td>

                <td className="p-4">
                  {customer.tenure_months}
                </td>

                <td className="p-4">
                  {customer.monthly_charges}
                </td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      customer.prediction === "Churn"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {customer.prediction}
                  </span>
                </td>

                <td className="p-4">
                  {customer.churn_probability == null
                    ? "N/A"
                    : `${customer.churn_probability}%`}
                </td>
              </tr>
            ))}

            {customers.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-400">
                  No customer records available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PredictionTable;
