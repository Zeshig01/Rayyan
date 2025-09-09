import { IoMdClose } from "react-icons/io";
import { IoIosCheckmarkCircle , IoIosCloseCircle } from "react-icons/io";

const ComparisonTable = () => {
  const tableData = [
    { name: "AI & Deep Learning", check: true, alert: "cross" },
    { name: "Real-Time Sentiment Analysis", check: true, alert: "warning" },
    { name: "60+ Technical Indicators", check: true, alert: "cross" },
    { name: "Support/Resistance Predictions", check: true, alert: "warning" },
    { name: "Market Trend Detection", check: true, alert: "cross" },
  ];


  return (
    <div className="p-4 w-[95%] md:w-[80%] mx-auto">
      <table className="min-w-full  ">
        <thead className=" md:text-2xl font-normal text-black bg-white">
          <tr>
            <th className="border border-[#D8D8D8] px-4 py-8">Features</th>
            <th className="border border-[#D8D8D8] px-4 py-8">Prediction Web</th>
            <th className="border border-[#D8D8D8] px-4 py-8">Competitors</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index} >
              <td className="border text-center px-2 md:text-xl font-medium py-12">{row.name}</td>
              <td className="border px-2 py-12">
                <div className="flex justify-center items-center h-full">
                  <IoIosCheckmarkCircle className="text-green-600 text-2xl md:text-3xl" />
                </div>
              </td>
              <td className="border px-2 py-12">
                <div className="flex justify-center items-center h-full">
                  <IoIosCloseCircle className="text-red-500 text-2xl md:text-3xl" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ComparisonTable;
