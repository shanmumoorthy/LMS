// // import React from 'react'

// const HighlightText = ({ text }) => {
//   return (
//     <span className='font-bold text-richblue-200 gradient_color'>
//       {" "}
//       {text}
//     </span>
//   )
// }

// export default HighlightText
// import React from 'react'
import PropTypes from "prop-types";

const HighlightText = ({ text }) => {
  return (
    <span className="font-bold text-richblue-200 gradient_color">
      {text}
    </span>
  );
};

HighlightText.propTypes = {
  text: PropTypes.string.isRequired,
};

export default HighlightText;
