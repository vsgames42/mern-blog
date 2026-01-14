import React from 'react';
import { Button, Navbar, TextInput, NavbarCollapse, NavbarLink, NavbarToggle } from 'flowbite-react';
import { Link, useLocation } from 'react-router-dom';
import { AiOutlineSearch } from 'react-icons/ai';
import { FaMoon } from 'react-icons/fa';
 
function Header() {
  const path = useLocation().pathname;
  return (
    <Navbar className='border-b-2'>
      <Link to="/" className='self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white'>
        <span className='px-2 py-1 bg-linear-to-r from-teal-400 via-teal-500 to-teal-600 rounded-lg text-white'>LowPolyVerse</span>Blog
      </Link>
      <form>
        <TextInput 
          type='text'
          placeholder='Search...'
          rightIcon={AiOutlineSearch}
          className='hidden lg:inline'
        />
      </form>
      <Button className='w-12 h-10 lg:hidden' color="gray" pill>
        <AiOutlineSearch/>
      </Button>
      <div className='flex gap-2 md:order-2'>
        <Button className='w-12 h-10 hidden lg:inline' color="gray" pill>
          <FaMoon/>
        </Button>
        <Link to='/signin'>
          <Button className='bg-linear-to-r from-teal-400 via-teal-500 to-teal-600'>
            Sign In
          </Button>
        </Link>
        <NavbarToggle/>
      </div>
      <NavbarCollapse>
        <NavbarLink active={path == '/'} as={'div'}>
          <Link to='/' className='hover:text-teal-400'>
            Home
          </Link>
        </NavbarLink>
        <NavbarLink active={path == '/about'} as={'div'}>
          <Link to='/about' className='hover:text-teal-400'>
            About
          </Link>
        </NavbarLink>
        <NavbarLink active={path == '/projects'} as={'div'}>
          <Link to='/projects' className='hover:text-teal-400'>
            Projects
          </Link>
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  )
}

export default Header