import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import GetAvgRating from "../../../utils/avgRating"
import RatingStars from "../../common/RatingStars"
import Img from "./../../common/Img"
import PropTypes from "prop-types"

function Course_Card({ course, Height }) {
  const [avgReviewCount, setAvgReviewCount] = useState(0)

  useEffect(() => {
    const count = GetAvgRating(course.ratingAndReviews)
    setAvgReviewCount(count)
  }, [course])

  return (
    <div className="hover:scale-[1.03] transition-all duration-200 z-50">
      <Link to={`/courses/${course._id}`}>
        <div>
          <div className="rounded-lg">
            <Img
              src={course?.thumbnail}
              alt="course thumbnail"
              className={`${Height} w-full rounded-xl object-cover`}
            />
          </div>
          <div className="flex flex-col gap-2 px-1 py-3">
            <p className="text-xl text-richblack-5">{course?.courseName}</p>
            <p className="text-sm text-richblack-50">
              {course?.instructor?.firstName} {course?.instructor?.lastName}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-yellow-5">{avgReviewCount || 0}</span>
              <RatingStars Review_Count={avgReviewCount} />
              <span className="text-richblack-400">
                {course?.ratingAndReviews?.length} Ratings
              </span>
            </div>
            <p className="text-xl text-richblack-5">Rs. {course?.price}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

Course_Card.propTypes = {
  Height: PropTypes.string.isRequired,
  course: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    courseName: PropTypes.string.isRequired,
    instructor: PropTypes.shape({
      firstName: PropTypes.string,
      lastName: PropTypes.string,
    }),
    ratingAndReviews: PropTypes.arrayOf(
      PropTypes.shape({
        rating: PropTypes.number,
        review: PropTypes.string,
      })
    ),
    price: PropTypes.number.isRequired,
  }).isRequired,
}

export default Course_Card
