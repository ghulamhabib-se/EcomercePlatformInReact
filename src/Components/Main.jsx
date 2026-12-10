import NavBar from './NavBar';
import ProductCard from './ProductCard';

function Main() {
    const dummyProducts = [
        {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        },
        {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }, {
            id: 1,
            name: "iPhone 12",
            price: 123,
            description: "Black blue with new look",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        },
        {
            id: 2,
            name: "iPhone 12 Pro",
            price: 456,
            description: "Graphite finish with Pro camera",

            image: "https://www.shutterstock.com/image-vector/free-product-red-label-icon-260nw-195886412.jpg"
        }
    ];

    return (
        <>
            {/* <NavBar /> */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 min-h-lvh p-6">
                {/* <h1 className="text-white text-3xl font-bold mb-6">u</h1> */}
                <ProductCard products={dummyProducts} />
            </div>
        </>
    );
}

export default Main;
