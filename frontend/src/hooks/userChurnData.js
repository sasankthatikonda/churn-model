// import { useChurnStore } from "./useChurnStorePlaceholder";

// import {
//   getExistingCustomers,
//   uploadCustomerCSV,
// } from "../services/churnService";

// import useChurnStore from "../store/churnStore";

// const useChurnData = () => {
//   const {
//     setData,
//     setLoading,
//     setError,
//     setSource,
//   } = useChurnStore();

//   const loadExistingCSV = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       setSource("Existing CSV");

//       const result = await getExistingCustomers();

//       setData(result);
//     } catch (error) {
//       setError(
//         error.response?.data?.detail ||
//         error.message ||
//         "Unable to load customer data"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const uploadCSV = async (file) => {
//     try {
//       setLoading(true);
//       setError(null);
//       setSource(file.name);

//       const result = await uploadCustomerCSV(file);

//       setData(result);
//     } catch (error) {
//       setError(
//         error.response?.data?.detail ||
//         error.message ||
//         "CSV upload failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     loadExistingCSV,
//     uploadCSV,
//   };
// };

// export default useChurnData;


import {
  getExistingCustomers,
  uploadCustomerCSV,
} from "../services/churnServices"

import useChurnStore from "../store/churnStore";

const useChurnData = () => {
  const setData = useChurnStore((state) => state.setData);
  const setLoading = useChurnStore((state) => state.setLoading);
  const setError = useChurnStore((state) => state.setError);
  const setSource = useChurnStore((state) => state.setSource);

  const loadExistingCSV = async () => {
    try {
      setLoading(true);
      setError(null);
      setSource("Existing CSV");

      const result = await getExistingCustomers();

      setData(result);
    } catch (error) {
      setError(
        error.response?.data?.detail ||
        error.message ||
        "Unable to load customer data"
      );
    } finally {
      setLoading(false);
    }
  };

  const uploadCSV = async (file) => {
    try {
      setLoading(true);
      setError(null);
      setSource(file.name);

      const result = await uploadCustomerCSV(file);

      setData(result);
    } catch (error) {
      setError(
        error.response?.data?.detail ||
        error.message ||
        "CSV upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    loadExistingCSV,
    uploadCSV,
  };
};

export default useChurnData;
