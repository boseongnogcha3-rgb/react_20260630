import React, { useState } from 'react'


const headerNav=[
    {
      title:"인트로",
      url:" #intro"  
    },
    {
      title:"스킬",
      url:"#skill"  
    },
    {
      title:"사이트",
      url:"#site"  
    },
    {
      title:"포트폴리오",
      url:"#port"  
    },
    {
      title:"컨텍트",
      url:"#contact"  
    },

]
const Header = () => {

    const [sh,setSh]= useState(false);
    // 거짓 -> 참으로 변경 , 참 -> 거짓으로 변경
    const toggleMenu =()=>{
        setSh((pShow)=> !pShow)
    }

  return (
    <header id='header' role='banner'>
        <div className="header_inner">
                <h1 className='header_logo'>
                    <a href="/">Portfolio <em>react.js</em></a>
                </h1>
                <nav className={`header_nav ${sh ? "show":""}`} role='navigation' aria-label='800이상일때 메뉴'>
                    <ul>
                         {headerNav.map((nav,key)=>(
                            <li key={key}><a href={nav.url}>{nav.title}</a></li>
                         ))}   
                        
                        
                       
                    </ul>
                </nav>
                <nav 
                    className='header_ham'
                    id='headerToggle'
                    role='button'
                    tabIndex={0}
                    aria-expanded={sh ? "true":"false"}
                    onClick={toggleMenu}
                    aria-label='800이상일때 메뉴'
                >
                    <span></span>
                </nav>
           
        </div>
    </header>
  )
}

export default Header
