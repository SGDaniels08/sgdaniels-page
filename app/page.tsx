import NavBar from "./navbar";

export default function Home() {
  return (
    <>
      <div id="pageHeader" className="flex flex-row font-sans dark:bg-black w-full h-[20vh]">
        <h1 className="bg-blue-300 w-1/4 font-[Calibri]">Shawn Daniels&apos; Page</h1>
        <NavBar />
        {/* <ul className="flex flex-row justify-around items-end bg-green-300 w-full">
          <li className="bg-red-100 center">Resume</li>
          <li>Software Development</li>
          <li>Voiceover</li>
          <li>Gardening</li>
        </ul> */}
      </div>
      <div id="pageBody" className="flex flex-row w-full h-[80vh]">
        <div id="leftFrame" className="flex flex-col wrap w-1/4">
          <h1 className="h-[10vh] w-full">Tab Name</h1>
          <ul className="flex flex-col w-full">
            <li>Thing 1</li>
            <li>Thing 2</li>
            <li>Thing 3</li>
          </ul>          
        </div>
        <div id="rightFrame" className="bg-orange-300 w-full">
          App stuff goes here
        </div>
      </div>
    </>
  );
}
