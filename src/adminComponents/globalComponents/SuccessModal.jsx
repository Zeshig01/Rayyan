
import icon from '../../assets/auth/success.svg'

const SuccessModal = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-[99999]" onClick={onClose}>
      <div className="text-white text-center px-8 py-10 2xl:py-12 2xl:p-12 bg-[var(--webBackground)] rounded-xl w-[90%] max-w-sm 2xl:max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="w-[90%] mx-auto space-y-4 2xl:space-y-8">
          <img src={icon} alt="" className="size-32 mx-auto" />
          <h2 className="text-2xl 2xl:text-4xl font-semibold">Successfully</h2>
          <p className="mb-6 2xl:text-xl">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal
