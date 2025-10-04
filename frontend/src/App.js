
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import LoginSignup from './Pages/LoginSignup';
import Cart from './Pages/Cart';
import Footer from './Components/Footer/Footer';
import banner_rpg from './Components/Assets/banner_rpg (1).png'
import banner_fps from './Components/Assets/banner_fps.png'
import banner_aa from './Components/Assets/banner_aa.png'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/rpg' element={<ShopCategory banner={banner_rpg} category="rpg"/>}/>
        <Route path='/FPS' element={<ShopCategory banner={banner_fps} category="FPS"/>}/>
        <Route path='/aa' element={<ShopCategory banner={banner_aa} category="aa"/>} />
        <Route path="/product" element={<Product/>}>
          <Route path=":productId" element={<Product/>}/>
        </Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<LoginSignup/>}/>
      </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
