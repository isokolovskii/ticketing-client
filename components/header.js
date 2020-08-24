import React, { memo } from 'react'
import Link from 'next/link'

const Header = memo(({ currentUser }) => {
  const links = [
    !currentUser && { label: 'SignUp', href: '/auth/signup' },
    !currentUser && { label: 'Sign In', href: '/auth/signin' },
    currentUser && { label: 'Sign out', href: '/auth/signout' },
  ]
    .filter((linkConfig) => linkConfig)
    .map(({ label, href }) => (
      <li className='nav-item' key={href}>
        <Link href={href}>
          <a className='nav-link'>{label}</a>
        </Link>
      </li>
    ))

  return (
    <nav className='navbar navbar-light bg-light'>
      <Link href='/'>
        <a className='navbar-brand'>GitTix</a>
      </Link>

      <div className='d-flex justify-content-end'>
        <ul className='nav d-flex align-items-center'>{links}</ul>
      </div>
    </nav>
  )
})

Header.displayName = 'Header'

export default Header
