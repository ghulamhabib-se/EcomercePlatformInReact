import CartCountContext from "../Context/CartCountContext";
import { useContext } from "react";
function ProductCard({ products }) {
    const[count, setCount] = useContext(CartCountContext);
    function handleAddToCart() {
        setCount(count + 1);
    }
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden p-4 flex flex-col justify-between">
                    <div className="flex flex-col">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-48 object-contain mb-4"
                        />
                        <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                        <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                        <p className="text-blue-700 font-bold text-lg mt-2">${item.price}</p>
                    </div>

                    <div className="flex gap-2 mt-4">
                        <button className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">Buy</button>
                        <button onClick={handleAddToCart} className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-50">
                            Add To Cart
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductCard;
