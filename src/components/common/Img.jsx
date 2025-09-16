// import React from 'react'
// import { LazyLoadImage } from 'react-lazy-load-image-component'
// import 'react-lazy-load-image-component/src/effects/blur.css'

// const Img = ({ src, className, alt }) => {
//     return (
//         <LazyLoadImage
//             className={`${className} `}
//             alt={alt || 'Image'}
//             effect='blur'
//             src={src}
//         />
//     )
// }


// export default Img
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import PropTypes from 'prop-types';

const Img = ({ src, className, alt }) => {
    return (
        <LazyLoadImage
            className={`${className}`}
            alt={alt || 'Image'}
            effect='blur'
            src={src}
        />
    )
}

Img.propTypes = {
    src: PropTypes.string.isRequired,
    className: PropTypes.string,
    alt: PropTypes.string
}

export default Img
