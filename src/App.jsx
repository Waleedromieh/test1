import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import './App.css'
import Layout from './Commponents/Layouts/Layout'
import About from './Commponents/About/About'
import Portfolio from './Commponents/Portfolio/Portfolio'
import Contact from './Commponents/Contact/Contact'
import Start from './Commponents/Start/Start'
function App() {
let x = createBrowserRouter([
  {path:'',element:<Layout/> , children:[
    {index:true, element:<Start/>},
    {path:'Start', element:<Start/>},
    {path:'About' , element:<About/>},
    {path:'Portfolio' , element:<Portfolio/>},
    {path:'Contact' , element:<Contact/>}
  ]}
])
  return (
    <>
    <RouterProvider router={x}></RouterProvider>
    </>
  )
}
export default App

