import AppShell from './components/layout/AppShell'

function App() {
  return (
    <AppShell>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#323338]">
            Welcome to Wasl
          </h1>

          <p className="mt-2 text-sm text-[#676879]">
            Your solution architecture workspace.
          </p>
        </div>

        <section className="rounded-lg border border-[#d0d4e4] bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-[#323338]">
            Workspace initialized
          </h2>

          <p className="mt-2 text-sm text-[#676879]">
            The Wasl application shell is now in place.
          </p>
        </section>
      </div>
    </AppShell>
  )
}

export default App
