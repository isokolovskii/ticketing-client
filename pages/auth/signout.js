import React, { memo, useEffect } from 'react'
import Router from 'next/router'

import { useRequest } from '../../hooks'

const SignOut = memo(() => {
  const [signOut] = useRequest({
    url: '/api/users/signout',
    method: 'post',
    body: {},
    onSuccess: () => Router.push('/'),
  })

  useEffect(async () => {
    await signOut()
  }, [])

  return <div>Signing you out...</div>
})

SignOut.displayName = 'SignOut'

export default SignOut
