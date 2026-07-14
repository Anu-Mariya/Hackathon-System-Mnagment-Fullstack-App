import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const AddTeam = () => {
 const [input, changeInput] = useState({
  name: "",
  leaderName: "",
  leaderEmail: "",
  leaderPhone: "",
  collegeName: "",
  numberOfMembers: "",
  projectTitle: "",
  problemStatementTrack: "",
  technologyStack: "",
  mentorName: "",
  registrationDate: "",
  tableNumber: ""
})

const inputHandler = (event) => {
  changeInput({ ...input, [event.target.name]: event.target.value })
}

const readValue = () => {

  console.log(input)

  axios.post("http://localhost:5000/add-team", input).then(

    (response) => {

      console.log(response.data)

      alert("Team Added Successfully")

    }
  ).catch(
    (error) => {
      console.log(error)
    }
  )

}

return (
  <div>
    <NavigationBar />
    <div className="container">
      <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
          <div className="row g-2">

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="name"
                value={input.name}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Leader Name</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="leaderName"
                value={input.leaderName}
              />
            </div>
            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Leader Email</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="leaderEmail"
                value={input.leaderEmail}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Leader Phone</label>
              <input
                type="email"
                className="form-control"
                onChange={inputHandler}
                name="leaderPhone"
                value={input.leaderPhone}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">College Name</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="collegeName"
                value={input.collegeName}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Number Of Members</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="numberOfMembers"
                value={input.numberOfMembers}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Project Title</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="projectTitle"
                value={input.projectTitle}
              />
            </div>
             <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Problem Statement Track</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="problemStatementTrack"
                value={input.problemStatementTrack}
              />
            </div>
            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Technology Stack</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="technologyStack"
                value={input.technologyStack}
              />
            </div>
            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Mentor Name</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="mentorName"
                value={input.mentorName}
              />
            </div>
            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Registration Date</label>
              <input
                type="Date"
                className="form-control"
                onChange={inputHandler}
                name="registrationDate"
                value={input.registrationDate}
              />
            </div>
            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <label className="form-label">Table Number</label>
              <input
                type="text"
                className="form-control"
                onChange={inputHandler}
                name="tableNumber"
                value={input.tableNumber}
              />
            </div>

            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
              <button className="btn btn-primary" onClick={readValue}>
                Submit
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
)
}

export default AddTeam