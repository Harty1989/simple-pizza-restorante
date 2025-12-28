import Header from "./components/Header";
import Menu from "./components/Menu";
import Items from "./components/Items";
import Footer from "./components/Footer";

const now = new Date();
const hour = now.getHours();
let open;
open = hour >= 10 && hour <= 22 ? true : false;
console.log(open);
console.log(hour);

function App() {
  return (
    <>
      <Header></Header>
      <Menu></Menu>
      <Items></Items>
      <Footer open={open}></Footer>
    </>
  );
}

export default App;
