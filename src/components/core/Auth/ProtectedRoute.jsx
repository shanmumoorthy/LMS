// // import React from 'react'
// import { useSelector } from 'react-redux'
// import { Navigate } from 'react-router-dom';


// const ProtectedRoute = ({ children }) => {

//     const { token } = useSelector(state => state.auth);

//     // user logged in
//     if (token !== null) {
//         return children;
//     }

//     return <Navigate to='/' />

// }

// export default ProtectedRoute
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import PropTypes from 'prop-types'

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth)

  // user logged in
  if (token !== null) {
    return children
  }

  return <Navigate to="/" />
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
}

export default ProtectedRoute
