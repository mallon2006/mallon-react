
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './componets/sectionone.jsx';
import SectionTwo from './componets/sectionTwo.jsx';
import Login from './componets/Login.jsx';
import SignUp from './componets/SignUp.jsx';
import SectionThree from './componets/sectionthree.jsx';
import Order from './componets/Order.jsx';

function Home() {
  return (
    <>
      <Header />
      <SectionTwo />
      <SectionThree />
    </>
  )
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/order/:slug" element={<Order />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
