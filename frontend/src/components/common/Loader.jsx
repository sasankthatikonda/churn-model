
const Loader = () => {
  return (
    <div className="flex items-center justify-center gap-3 py-10">
      <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      <p className="text-slate-600">
        Processing customer predictions...
      </p>
    </div>
  );
};

export default Loader;
