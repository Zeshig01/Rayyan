import ButtonPrimary from "../globalComponents/ButtonPrimary"

const UserSubcription = () => {
  return (
    <div className=" flex justify-center h-full">
      <div className="bg-[var(--bdSecondary)] relative p-8 rounded-lg text-center w-full  flex flex-col justify-center">
              <h2 className="absolute top-4 left-6 text-sm lg:text-lg 2xl:text-2xl font-semibold mb-6">Your Subscription</h2>
              
              <div className="relative size-40 2xl:size-80 mx-auto mt-4 md:mt-0 mb-6">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="red"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="251"
                    strokeDashoffset="30"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">28 days</div>
              </div>
              <p className="text-gray-400 mb-2 2xl:mb-4 2xl:text-2xl">● Active date: 17, Apr</p>
              <p className="text-green-400 mb-2 2xl:mb-4 2xl:text-2xl">● Remaining: 2 days</p>
              <p className="text-red-400 mb-6 2xl:mb-8 2xl:text-2xl">● Renewal: 16, May</p>
              <div>
              <ButtonPrimary text="Renew"  onClick={() => alert("Edit clicked")} className="mx-auto"/>
              </div>
            </div>
    </div>
  )
}

export default UserSubcription