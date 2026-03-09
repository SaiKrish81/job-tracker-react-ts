import JobCard from "./JobCard"

function App() {

const jobs = [
  { id: 1, company: "Google", role: "Frontend Developer", status: "Applied" },
  { id: 2, company: "Amazon", role: "React Developer", status: "Interview" },
  { id: 3, company: "Microsoft", role: "Full Stack Developer", status: "Rejected" },
  { id: 4, company: "Infosys", role: "Software Engineer", status: "Offer" }
]

  return (
    <div>
      <h1>Job Tracker</h1>

      {jobs.map((job) => (
        <JobCard
          key={job.id}
          company={job.company}
          role={job.role}
          status={job.status}
        />
      ))}

    </div>
  )
}

export default App