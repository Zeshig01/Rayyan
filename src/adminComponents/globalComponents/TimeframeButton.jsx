const TimeframeButton = ({ label, value, activeTimeframe, onClick }) => {
  return (
    <button
      className={`px-3 py-1 rounded ${activeTimeframe === value ? "bg-[#313135]" : "bg-transparent"}`}
      onClick={() => onClick(value)}
    >
      {label}
    </button>
  );
};

export default TimeframeButton;
