import { useState } from "react";

function Colors() {
  const colors = [
    {
      id: "blue",
      name: "Titânio Azul",
      image: "../../public/img/iphone-blue.jpg",
      colorClass: "bg-blue-500",
    },
    {
      id: "silver",
      name: "Titânio Natural",
      image: "../../public/img/iphone-silver.jpg",
      colorClass: "bg-gray-300",
    },
    {
      id: "orange",
      name: "Titânio Laranja",
      image: "../../public/img/iphone-orange.jpg",
      colorClass: "bg-orange-500",
    },
  ];

  const models = [
    {
      name: "Pro max",
      screen: "6.9 polegadas",
      storage: "256GB, 512GB ou 1TB",
      battery: "33h de vídeo",
      weight: "221g",
    },
    {
      name: "Pro",
      screen: "6.3 polegadas",
      storage: "128GB, 256GB ou 512GB",
      battery: "29h de vídeo",
      weight: "199g",
    },
  ];

  const [selectedColor, setSelectedColor] = useState("blue");
  return (
    <section id="colors" className="bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb:text-6xl font-bold mb-4"></h2>
          <p className="text-xl text-gray-400"></p>
        </div>
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-3xl">
            <div className="relative flex items-center justify-center min-h-[500px]">
              <img
                src={colors.find((color) => color.id === selectedColor).image}
                alt="iphone 17"
                className="max-w-full max-h-[600px] mx-auto"
              ></img>
              <div className="absolute bottom-8 left-0 right-0 text-center">
                <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/40 inline-block cursor-pointer hover:scale-105 transition-all duration-300">
                  <h3 className="text-2xl font-semibold">
                    {colors.find((color) => color.id === selectedColor).name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex justify-center items-center gap-4">
              {colors.map((color) => (
                <button
                  key={color.id}
                  className="cursor-pointer hover:scale-105 hover:transition-all duration-300 relative transition-all duration-300 w-12 h-12 rounded-full"
                  onClick={() => setSelectedColor(color.id)}
                >
                  <div
                    className={`${color.colorClass} w-12 h-12 rounded-full border-4 ${selectedColor === color.id ? "border-white" : "border-gray-600"}`}
                  ></div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-8 mt-20">
              {models.map((model, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-gray-800 cursor-pointer hover:scale-105 transition-all duration-300"
                >
                  <div className="text-4xl mb-4">📱</div>
                  <h3 className="text-2xl font-bold mb-3">{model.name}</h3>
                  <p className="text-gray-400 mb-4">
                    {model.screen}
                    <ul className="space-y-2 text-gray-300">
                      <li>{model.storage}</li>
                      <li>{model.battery}</li>
                      <li>{model.weight}</li>
                    </ul>
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-12 mb-8 cursor-pointer rounded-full py-4 text-lg transition-all hover:scale-105 duration-300 shadow-md shadow-blue-500/50">
                Compre agora a partir de R$ 9.950
              </button>
              <p>ou até em 12x de R$ 829,17 sem juros</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Colors;
