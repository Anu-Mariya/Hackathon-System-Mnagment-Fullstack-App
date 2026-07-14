import axios from "axios"
import { useEffect, useState } from "react"
import NavigationBar from "./NavigationBar"


const ViewAllTeams = () => {
    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("http://localhost:5000/view-team").then(
            (response) => (
                changeData(response.data)
            )
        ).catch(
            (error) => {
            console.log(error)
        }
        )
        
    }

    useEffect(
        () => (
            fetchData()
        ),[]
    )

    return (
        <div>
           <NavigationBar />
            <div className="container mt-5">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <div className="row g-3">
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                                <table className="table table-striped table-hover table-bordered align-middle text-center">
                                    <thead className="table-primary">
                                        <tr>
                                            <th>Name</th>
                                            <th>Leader Nmae</th>
                                            <th>Leader Email</th>
                                            <th>Leader Phone</th>
                                            <th>College Name</th>
                                            <th>No Of Members</th>
                                            <th>Project Title</th>
                                            <th>Problem Statement Track</th>
                                            <th>Technology Stack</th>
                                            <th>Mentor Name</th>
                                            <th>Registration Date</th>
                                            <th>Table Number</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map(
                                            (value, index) => {
                                                return (
                                                    <tr>
                                                        <th>{value.name}</th>
                                                        <th>{value.leaderName}</th>
                                                        <th>{value.leaderEmail}</th>
                                                        <th>{value.eaderPhone}</th>
                                                        <th>{value.collegeName}</th>
                                                        <th>{value.numberOfMembers}</th>
                                                        <th>{value.projectTitle}</th>
                                                        <th>{value.problemStatementTrack}</th>
                                                        <th>{value.technologyStack}</th>
                                                        <th>{value.mentorName}</th>
                                                        <th>{value.registrationDate}</th>
                                                        <th>{value.tableNumber}</th>
                                                    </tr>
                                                )
                                            }
                                        )}




                                    </tbody>
                                </table>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default ViewAllTeams