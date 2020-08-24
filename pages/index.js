import React, { memo } from 'react'

import { buildClient } from '../api'

const LandingPage = memo(({ currentUser }) =>
  currentUser ? <h1>You are signed in</h1> : <h1>You are not signed in</h1>
)

LandingPage.displayName = 'LandingPage'

LandingPage.getInitialProps = async (context) => {
  const { data } = await buildClient(context).get('/api/users/currentuser')
  return data
}

export default LandingPage
