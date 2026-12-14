import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import ProjectsPage from './features/projects/pages/ProjectsPage'

const pages = [
  { path: 'requirements', title: 'Requirements' },
  { path: 'architecture', title: 'Architecture' },
  { path: 'security', title: 'Security' },
  { path: 'cost-estimation', title: 'Cost Estimation' },
  { path: 'documents', title: 'Documents' },
  { path: 'settings', title: 'Settings' },
]

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/projects" element={<ProjectsPage />} />

          <Route
            path="/projects/:projectId"
            element={
              <div>
                <h1 className="text-2xl font-bold text-[#323338]">
                  Project Details
                </h1>
                <p className="mt-2 text-sm text-[#676879]">
                  The project details workspace will be implemented in Step 8.
                </p>
              </div>
            }
          />

          {pages.map((page) => (
            <Route
              key={page.path}
              path={`/${page.path}`}
              element={
                <div>
                  <h1 className="text-2xl font-bold text-[#323338]">
                    {page.title}
                  </h1>
                  <p className="mt-2 text-sm text-[#676879]">
                    The {page.title.toLowerCase()} workspace will be built in
                    a future implementation step.
                  </p>
                </div>
              }
            />
          ))}
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
