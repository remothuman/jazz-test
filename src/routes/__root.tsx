import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { JazzWrapper } from '../integrations/JazzWrapper'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      {/* <div>Hello "__root"!</div> */}
      <JazzWrapper>
        <Outlet />
      </JazzWrapper>
    </React.Fragment>
  )
}
