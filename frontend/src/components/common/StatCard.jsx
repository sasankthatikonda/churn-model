
const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>

        {Icon && (
          <Icon className={color} size={25} />
        )}
      </div>

      <h2 className={`mt-4 text-3xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
};

export default StatCard;
