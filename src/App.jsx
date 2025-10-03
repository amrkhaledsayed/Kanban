import { useEffect, useState } from "react";
import Header from "./Components/Header";
import SideMenu from "./Components/SideMenu";
import WorkSpace from "./Components/WorkSpace";
import { AppContext } from "./AppContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HiMenu } from "react-icons/hi";
import DialogDemo from "./Components/Dialog";
import AddNewBoardForm from "./Components/AddNewBoardForm";

function App() {
  const [selectedBoardIndex, setSelectedBoardIndex] = useState(0);
  const [data, setData] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpenMenu, setOpenMenu] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const savedData = localStorage.getItem("data");
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(data));
  }, [data]);

  return (
    <AppContext.Provider
      value={{
        data: data,
        setData,
        selectedBoardIndex,
        setSelectedBoardIndex,
      }}
    >
      <div className="flex h-screen">
        {isMobile ? (
          isOpenMenu && (
            <SideMenu
              isMobile={isMobile}
              isOpenMenu={isOpenMenu}
              setOpenMenu={setOpenMenu}
              setDialogOpen={setDialogOpen}
              className="fixed z-10 h-screen"
            />
          )
        ) : (
          <SideMenu setDialogOpen={setDialogOpen} />
        )}

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-auto">
          <Header
            isMobile={isMobile}
            handleOpenMenu={() => setOpenMenu(true)}
          />
          <WorkSpace />
        </div>
      </div>

      <DialogDemo
        isOpen={isDialogOpen}
        setOpen={setDialogOpen}
        title="Create New Board"
      >
        <AddNewBoardForm
          toggleDialog={setDialogOpen}
          setSelectedBoardIndex={setSelectedBoardIndex}
        />
      </DialogDemo>

      <ToastContainer position="top-right" autoClose={3000} />
    </AppContext.Provider>
  );
}

export default App;
