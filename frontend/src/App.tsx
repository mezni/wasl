
function App() {
  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <header className="h-12 bg-[#eceff8] border-b border-[#d0d4e4] px-6 flex items-center">
        <div className="flex items-center gap-2 font-bold text-[#323338]">
          <span className="w-7 h-7 rounded-md bg-[#0073ea] text-white flex items-center justify-center">
            W
          </span>
          wasl
          <span className="font-normal text-[#676879]">
            Solution Architecture Workspace
          </span>
        </div>
      </header>

      <main className="p-8">
        <h1 className="text-2xl font-bold text-[#323338]">
          Welcome to Wasl
        </h1>

        <p className="mt-2 text-sm text-[#676879]">
          Your solution architecture workspace.
        </p>

        <div className="mt-6 bg-white border border-[#d0d4e4] rounded-lg p-6">
          <h2 className="font-semibold text-[#323338]">
            Workspace initialized
          </h2>
          <p className="mt-2 text-sm text-[#676879]">
            Wasl frontend is running successfully.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App

