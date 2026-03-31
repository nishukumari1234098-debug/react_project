function Header(){
  return(
    <header>
          <div className='head'>
            <div className='namelogo'>
              <div className='logo'>NS</div>
              <div>
                <h1>Nisha Singh</h1>
                <p>BCA Student</p>
              </div>
            </div>
    
            <div>
              <nav>
                <ul className='navbar'>
                  <li><a href="#about">About</a></li>
                  <li><a href="#education">Education</a></li>
                  <li><a href="#project">Project</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </header>
  )
}
export default Header