import data from "./data.json"

function App() {

  return (
    <>
      {data.map((items) => {
        return (
          <div className="bg-[#242424] h-[20rem] m-6 rounded-4xl flex items-center justify-between p-[2rem] hover:bg-[#2f2f2f] transition-all duration-200 cursor-pointer">
            <img src={items.image} className="h-[12rem] rounded-2xl ml-[3rem]" />

            <div className="flex flex-col gap-2 w-[70%]">
              <h1 className="font-bold text-xl">{items.title}</h1>
              <span className="text-gray-500">{`⭐ ${items.rating} ${items.reviews}`}</span>
              <ul className="list-disc ml-5">
                {items.details.map((specs) => {
                  return (<li>{specs}</li>)
                })}
              </ul>

              <div className="mt-2">
                <p className="text-green-700">{items.offers.exchangeOffer}</p>
                <p className="text-green-400">{items.offers.bankOffer}</p>
              </div>
            </div>


            <div className="flex flex-col items-end">
              <p className="text-xl font-bold">{items.price}</p>
              <p className="line-through">{items.originalPrice}</p>
              <p className="text-green-400">{items.discount}</p>
            </div>
          </div>
        )
      })}
    </>
  )
}

export default App
