
const CoinSelect = () => {
  return (
    <div>
      <form class="max-w-20 mx-auto">
        <select  id="countries" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
          <option selected>BTC</option>
          <option value="US">SOL</option>
          <option value="CA">TRUMP</option>
          <option value="FR">SHIB</option>
          <option value="DE">DOGE</option>
          <option value="DE">PEPE</option>
          <option value="DE">TON</option>
        </select>
      </form>
    </div>
  )
}

export default CoinSelect