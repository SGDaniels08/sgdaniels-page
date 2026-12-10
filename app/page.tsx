import ActivePane from "./activepane";
import NavBar from "./navbar";
import TabNav from "./tabnav";

export default function Home() {
  return (
    <>
      <div id="pageHeader" className="flex flex-row font-sans dark:bg-black w-full h-[20vh]">
        <h1 className="bg-blue-300 w-1/4 font-[Calibri]">Shawn Daniels&apos; Page</h1>
        <NavBar />
      </div>
      <div id="pageBody" className="flex flex-row w-full h-[80vh]">
        <TabNav />
        <ActivePane />
      </div>
    </>
  );
}
