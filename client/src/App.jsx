export default function App() {
  return (
    <div className="container">
      <aside className="sidebar">
        <h2>SupportDesk</h2>
        <ul>
          <li>Dashboard</li>
          <li>Tickets</li>
          <li>Users</li>
        </ul>
      </aside>

      <main className="content">
        <h1>Support Ticket Dashboard</h1>

        <div className="tickets">
          <div className="ticket open">
            <h3>Website Error</h3>
            <p>Status: Open</p>
          </div>

          <div className="ticket progress">
            <h3>Email Configuration</h3>
            <p>Status: In Progress</p>
          </div>

          <div className="ticket closed">
            <h3>Printer Setup</h3>
            <p>Status: Closed</p>
          </div>
        </div>
      </main>
    </div>
  )
}
