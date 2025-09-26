import Main from "./components/Main"
import Header from "./components/Header"
import Footer from "./components/Footer"


function App() {
  
  return (
    <div className="h-auto flex flex-col gap-6 items-center w-full m-auto dark:text-white dark:bg-[#111827]">
      <div className="md:flex md:justify-between md:px-10 w-80 md:w-200">
        <h1 className='w-full text-2xl pt-2 font-black text-start'>The creative crew</h1>
        <Header/>
      </div>
      <Main/>
      <Footer/>
    </div>
  )
}

export default App
