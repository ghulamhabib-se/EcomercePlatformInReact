import SearchBar from "./SearchBar";
import Cart from "./Cart";
import Login from "./Login";
function NavBar() {
    return (
        <div className="bg-black p-3 flex text-white justify-between items-center">
            <h1>Xians Stores</h1>
            <SearchBar />

            <nav className="flex gap-5">
                <a href="#">Order</a>
                <Cart />
                <Login />
            </nav>
            
        </div>
    )
}
export default NavBar;