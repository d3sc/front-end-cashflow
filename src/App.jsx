import "./App.css";
import Table from "./components/Table";
import InputTransaction from "./components/InputTransaction";
import ButtonNav from "./components/ButtonNav";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <>
      <div className="drawer lg:drawer-open">
        <Navbar>
          <Table />
          <ButtonNav />
          <InputTransaction />
        </Navbar>

        <Sidebar />
      </div>
    </>
  );
}

export default App;
