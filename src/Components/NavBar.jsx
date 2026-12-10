import SearchBar from "./SearchBar";
import Cart from "./Cart";
import Login from "./Login";
function NavBar() {
    return (
        <div className="bg-black p-3 flex text-white justify-between items-center ">
            <h1 className="text-amber-700 text-xl font-bold">Xians Stores</h1>
            <SearchBar />

            <nav className="flex gap-5 items-center">
                <a className="text-xl font-bold hover:underline hover:decoration-2" href="#">Order</a>
                <Cart />
                <Login />
            </nav>
            
        </div>
    )
}
export default NavBar;