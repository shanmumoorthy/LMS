// import { useState } from "react"
// import { AiFillCaretDown } from "react-icons/ai"
// import { FaPlus } from "react-icons/fa"
// import { MdEdit } from "react-icons/md"
// import { RiDeleteBin6Line } from "react-icons/ri"
// import { RxDropdownMenu } from "react-icons/rx"
// import { useDispatch, useSelector } from "react-redux"

// import { deleteSection, deleteSubSection } from "../../../../../services/operations/courseDetailsAPI"
// import { setCourse } from "../../../../../slices/courseSlice"

// import ConfirmationModal from "../../../../common/ConfirmationModal"
// import SubSectionModal from "./SubSectionModal"




// export default function NestedView({ handleChangeEditSectionName }) {

//   const { course } = useSelector((state) => state.course)
//   const { token } = useSelector((state) => state.auth)
//   const dispatch = useDispatch()

//   // States to keep track of mode of modal [add, view, edit]
//   const [addSubSection, setAddSubsection] = useState(null)
//   const [viewSubSection, setViewSubSection] = useState(null)
//   const [editSubSection, setEditSubSection] = useState(null)
//   // to keep track of confirmation modal
//   const [confirmationModal, setConfirmationModal] = useState(null)

//   // Delele Section
//   const handleDeleleSection = async (sectionId) => {
//     const result = await deleteSection({ sectionId, courseId: course._id, token, })
//     if (result) {
//       dispatch(setCourse(result))
//     }
//     setConfirmationModal(null)
//   }

//   // Delete SubSection 
//   const handleDeleteSubSection = async (subSectionId, sectionId) => {
//     const result = await deleteSubSection({ subSectionId, sectionId, token })
//     if (result) {
//       // update the structure of course - As we have got only updated section details 
//       const updatedCourseContent = course.courseContent.map((section) =>
//         section._id === sectionId ? result : section
//       )
//       const updatedCourse = { ...course, courseContent: updatedCourseContent }
//       dispatch(setCourse(updatedCourse))
//     }
//     setConfirmationModal(null)
//   }

//   return (
//     <>
//       <div
//         className="rounded-2xl bg-richblack-700 p-6 px-8"
//         id="nestedViewContainer"
//       >
//         {course?.courseContent?.map((section) => (
//           // Section Dropdown
//           <details key={section._id} open>
//             {/* Section Dropdown Content */}
//             <summary className="flex cursor-pointer items-center justify-between border-b-2 border-b-richblack-600 py-2">
//               {/* sectionName */}
//               <div className="flex items-center gap-x-3">
//                 <RxDropdownMenu className="text-2xl text-richblack-50" />
//                 <p className="font-semibold text-richblack-50">
//                   {section.sectionName}
//                 </p>
//               </div>

//               <div className="flex items-center gap-x-3">
//                 {/* Change Edit SectionName button */}
//                 <button
//                   onClick={() =>
//                     handleChangeEditSectionName(
//                       section._id,
//                       section.sectionName
//                     )
//                   }
//                 >
//                   <MdEdit className="text-xl text-richblack-300" />
//                 </button>

//                 <button
//                   onClick={() =>
//                     setConfirmationModal({
//                       text1: "Delete this Section?",
//                       text2: "All the lectures in this section will be deleted",
//                       btn1Text: "Delete",
//                       btn2Text: "Cancel",
//                       btn1Handler: () => handleDeleleSection(section._id),
//                       btn2Handler: () => setConfirmationModal(null),
//                     })
//                   }
//                 >
//                   <RiDeleteBin6Line className="text-xl text-richblack-300" />
//                 </button>

//                 <span className="font-medium text-richblack-300">|</span>
//                 <AiFillCaretDown className={`text-xl text-richblack-300`} />
//               </div>

//             </summary>
//             <div className="px-6 pb-4">
//               {/* Render All Sub Sections Within a Section */}
//               {section.subSection.map((data) => (
//                 <div
//                   key={data?._id}
//                   onClick={() => setViewSubSection(data)}
//                   className="flex cursor-pointer items-center justify-between gap-x-3 border-b-2 border-b-richblack-600 py-2"
//                 >
//                   <div className="flex items-center gap-x-3 py-2 ">
//                     <RxDropdownMenu className="text-2xl text-richblack-50" />
//                     <p className="font-semibold text-richblack-50">
//                       {data.title}
//                     </p>
//                   </div>
//                   <div
//                     onClick={(e) => e.stopPropagation()}
//                     className="flex items-center gap-x-3"
//                   >
//                     <button
//                       onClick={() =>
//                         setEditSubSection({ ...data, sectionId: section._id })
//                       }
//                     >
//                       <MdEdit className="text-xl text-richblack-300" />
//                     </button>
//                     <button
//                       onClick={() =>
//                         setConfirmationModal({
//                           text1: "Delete this Sub-Section?",
//                           text2: "This lecture will be deleted",
//                           btn1Text: "Delete",
//                           btn2Text: "Cancel",
//                           btn1Handler: () =>
//                             handleDeleteSubSection(data._id, section._id),
//                           btn2Handler: () => setConfirmationModal(null),
//                         })
//                       }
//                     >
//                       <RiDeleteBin6Line className="text-xl text-richblack-300" />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//               {/* Add New Lecture to Section */}
//               <button
//                 onClick={() => setAddSubsection(section._id)}
//                 className="mt-3 flex items-center gap-x-1 text-yellow-50"
//               >
//                 <FaPlus className="text-lg" />
//                 <p>Add Lecture</p>
//               </button>
//             </div>
//           </details>
//         ))}
//       </div>



//       {/* Modal Display */}
//       {addSubSection ? (
//         <SubSectionModal
//           modalData={addSubSection}
//           setModalData={setAddSubsection}
//           add={true}
//         />
//       ) : viewSubSection ? (
//         <SubSectionModal
//           modalData={viewSubSection}
//           setModalData={setViewSubSection}
//           view={true}
//         />
//       ) : editSubSection ? (
//         <SubSectionModal
//           modalData={editSubSection}
//           setModalData={setEditSubSection}
//           edit={true}
//         />
//       ) : (
//         <></>
//       )}
//       {/* Confirmation Modal */}
//       {confirmationModal ? (
//         <ConfirmationModal modalData={confirmationModal} />
//       ) : (
//         <></>
//       )}
//     </>
//   )
// }
import { useState } from "react"
import PropTypes from "prop-types"
import { AiFillCaretDown } from "react-icons/ai"
import { FaPlus } from "react-icons/fa"
import { MdEdit } from "react-icons/md"
import { RiDeleteBin6Line } from "react-icons/ri"
import { RxDropdownMenu } from "react-icons/rx"
// import { useDispatch, useSelector } from "react-redux"
import { useSelector } from "react-redux"

export default function NestedView({ handleChangeEditSectionName }) {
  const [activeSection, setActiveSection] = useState(null)
  const { course } = useSelector((state) => state.course)
  // const dispatch = useDispatch()

  const toggleSection = (id) => {
    setActiveSection((prev) => (prev === id ? null : id))
  }

  return (
    <div className="rounded-lg border border-richblack-700 bg-richblack-800 p-4">
      {course?.courseContent?.map((section) => (
        <div key={section._id} className="mb-4 rounded-lg bg-richblack-700">
          {/* Section Header */}
          <div
            className="flex cursor-pointer items-center justify-between p-4"
            onClick={() => toggleSection(section._id)}
          >
            <div className="flex items-center gap-2 text-lg font-medium text-richblack-5">
              <RxDropdownMenu />
              {section.sectionName}
            </div>
            <div className="flex items-center gap-3 text-richblack-200">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleChangeEditSectionName(section._id, section.sectionName)
                }}
              >
                <MdEdit />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  // TODO: dispatch delete section action
                }}
              >
                <RiDeleteBin6Line />
              </button>
              <AiFillCaretDown
                className={`transition-transform duration-200 ${
                  activeSection === section._id ? "rotate-180" : ""
                }`}
              />
            </div>
          </div>

          {/* Subsections */}
          {activeSection === section._id && (
            <div className="ml-6 space-y-3 p-2">
              {section.subSection?.map((sub) => (
                <div
                  key={sub._id}
                  className="flex items-center justify-between rounded-md bg-richblack-600 px-3 py-2"
                >
                  <span className="text-richblack-25">{sub.title}</span>
                  <div className="flex items-center gap-2 text-richblack-200">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        // TODO: dispatch edit subsection action
                      }}
                    >
                      <MdEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        // TODO: dispatch delete subsection action
                      }}
                    >
                      <RiDeleteBin6Line />
                    </button>
                  </div>
                </div>
              ))}
              {/* Add new subsection */}
              <button className="flex items-center gap-2 text-yellow-50">
                <FaPlus /> Add Lecture
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

NestedView.propTypes = {
  handleChangeEditSectionName: PropTypes.func.isRequired,
  // ✅ validate course structure
  course: PropTypes.shape({
    courseContent: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
        sectionName: PropTypes.string.isRequired,
        subSection: PropTypes.arrayOf(
          PropTypes.shape({
            _id: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
          })
        ),
      })
    ),
  }),
}
