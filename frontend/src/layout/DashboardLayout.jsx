import Sidebar from '../components/Sidebar.jsx'
import Navbar from '../components/Navbar.jsx'

function DashboardLayout({ children, onSectionChange, activeSection = 'pdf' }) {
  const handleChange = (next) => {
    if (onSectionChange) {
      onSectionChange(next)
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activeSection={activeSection} onChangeSection={handleChange} />
      <div className="flex flex-1 flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            {children(activeSection)}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout

