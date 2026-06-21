function Dashboard() {
  const events = [
    {
      id: 1,
      title: "Tech Fest 2026",
      date: "25 June 2026",
    },
    {
      id: 2,
      title: "Hackathon",
      date: "30 June 2026",
    },
    {
      id: 3,
      title: "Coding Contest",
      date: "5 July 2026",
    },
  ];

  return (
    <div className="container mt-5">
      <h1 className="text-white mb-4">
        Student Dashboard
      </h1>

      <div className="row">
        {events.map((event) => (
          <div className="col-md-4 mb-4" key={event.id}>
            <div className="card p-3">
              <h4>{event.title}</h4>
              <p>{event.date}</p>

              <button className="btn btn-primary">
                Register
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;