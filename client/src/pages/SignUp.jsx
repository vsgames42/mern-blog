import { Button, Label, TextInput } from 'flowbite-react';
import React from 'react';
import { Link } from 'react-router-dom';
 
function SignUp() {
  return (
    <div className='min-h-screen mt-20'>
      <div className="flex p-3 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-5">
        <div className="flex-1">
          <Link to="/" className='self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white'>
            <span className='px-2 py-1 bg-linear-to-r from-teal-400 via-teal-500 to-teal-600 rounded-lg text-white'>LowPolyVerse</span>Blog
          </Link>
          <p className='text-sm mt-5 text-white'>Community for our Students to Share their Work and help each other.</p>
        </div>
        <div className="flex-1">
          <form className='flex flex-col gap-4'>
            <div>
              <Label>Username</Label>
              <TextInput
                type='text'
                placeholder='Username'
                id = 'username'
              />
            </div>
            <div>
              <Label>Email</Label>
              <TextInput
                type='text'
                placeholder='Email'
                id = 'email'
              />
            </div>
            <div>
              <Label>Password</Label>
              <TextInput
                type='text'
                placeholder='Password'
                id = 'password'
              />
            </div>
            <Button className='bg-linear-to-r from-teal-400 via-teal-500 to-teal-600' type='submit'>
              Sign Up
            </Button>
          </form>
          <div className='flex gap-2 text-sm mt-5'>
            <span className='text-white'>Have an account?</span>
            <Link to='/signin' className='text-teal-300'>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUp