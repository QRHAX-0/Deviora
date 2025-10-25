import { Link } from "react-router-dom"
import Card from "./Card"
const HomeCard = () => {
    return (
        <>
            <section className="py-4">
                <div className="container-xl lg:container m-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
                        <Card>
                            <h2 className="text-2xl font-bold">For Developers</h2>
                            <p className="mt-2 mb-4">
                                Explore real-world opportunities and boost your career with Deviora
                            </p>
                            <Link
                                to="/jobs"
                                className="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700"
                            >
                                Explore Jobs
                            </Link>
                        </Card>
                        <Card bg = "bg-section-cardEmpBg">
                            <h2 className="text-2xl font-bold">For Employers</h2>
                            <p className="mt-2 mb-4">
                                Post your openings and find skilled developers in seconds
                            </p>
                            <Link
                                to="/add-job"
                                className="inline-block bg-button-bg hover:bg-button-hover text-white rounded-lg px-4 py-2"
                            >
                                Add Job
                            </Link>
                        </Card>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HomeCard