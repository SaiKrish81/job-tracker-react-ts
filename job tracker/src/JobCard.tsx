interface JobProps {
  company: string
  role: string
  status: string
}

function JobCard({ company, role, status }: JobProps) {
  return (
    <div style={{border: "1px solid gray", padding: "10px", margin: "10px"}}>
      <h3>{company}</h3>
      <p>Role: {role}</p>
      <p>Status: {status}</p>
    </div>
  )
}

export default JobCard