import React, { useContext, useState } from 'react'
import './Navbar.css'
import cart_icon from '../Assets/cart_icon.png'
import { Link, Links } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menu,setMenu] = useState("shop");
  const {getTotalCartItems} = useContext(ShopContext);

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <p>GAMESTOP</p>
      </div>
      <ul className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration: 'none'}} to="/">Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("rpg")}}><Link style={{textDecoration: 'none'}} to="/rpg">Role-Playing Games</Link>{menu==="rpg"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("fps")}}><Link style={{textDecoration: 'none'}} to="/fps">First Person Shooter</Link>{menu==="fps"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("aa")}}><Link style={{textDecoration: 'none'}} to='/aa'>Action-Adventure</Link>{menu==="aa"?<hr/>:<></>}</li>
      </ul>
      <div className='nav-login-cart'>
        {localStorage.getItem('auth-token')
        ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
        :<Link to='/login'><button>Login</button></Link>}
        <Link to='/cart'><img src={cart_icon} height="50px" alt="" /></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar