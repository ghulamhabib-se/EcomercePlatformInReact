import Header from "./Components/Header";
// import Body from "./Components/Body"
import { useState } from "react";
import Main from "./Components/Main";
import Footer from "./Components/Footer";
import CartCountContext from "./Context/CartCountContext";
function App() {
    const [count, setCount] = useState(0);
    return (
        <>
            <CartCountContext value={[count, setCount]}>
                <Header />
                <Main />
                <Footer />
            </CartCountContext>


        </>
    );
}
export default App;