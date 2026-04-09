function Dashboard({ user, onLogout, loading }) {
  return (
    <section className="dashboard">
      <h2>SECURE TERMINAL</h2>

      <div className="user-card">
        <p className="label">AUTHORIZED USER</p>
        <p className="value">{user?.email ?? 'EMAIL UNAVAILABLE'}</p>
        <p className="muted">ID: {user?.uid ?? '---'}</p>
      </div>

      <button className="primary" type="button" onClick={onLogout} disabled={loading}>
        {loading ? 'DISCONNECTING...' : 'DISCONNECT'}
      </button>
    </section>
  )
}

export default Dashboard
