import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import {
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
  StatusBadge,
} from './components/common'

const pages = [
  { path: 'dashboard', title: 'Dashboard' },
  { path: 'projects', title: 'Projects' },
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

          {pages.map((page) => (
            <Route
              key={page.path}
              path={`/${page.path}`}
              element={
                page.path === 'dashboard' ? (
                  <div>
                    <PageHeader
                      title="Dashboard"
                      description="Your solution architecture workspace."
                      actions={<Button>New Project</Button>}
                    />

                    <div className="grid gap-4 md:grid-cols-2">
                      <Card>
                        <h2 className="font-semibold text-[#323338]">
                          Projects
                        </h2>
                        <p className="mt-2 text-sm text-[#676879]">
                          Your projects will appear here.
                        </p>
                        <div className="mt-3">
                          <StatusBadge label="Active" tone="success" />
                        </div>
                      </Card>

                      <Card>
                        <h2 className="mb-3 font-semibold text-[#323338]">
                          Component test
                        </h2>
                        <Input
                          id="project-search"
                          label="Project name"
                          placeholder="Enter a project name"
                          hint="This is a reusable input component."
                        />
                      </Card>
                    </div>

                    <Card className="mt-4">
                      <EmptyState
                        title="No projects yet"
                        description="Create your first project to start designing its architecture."
                        action={<Button>Create project</Button>}
                      />
                    </Card>
                  </div>
                ) : (
                  <div>
                    <h1 className="text-2xl font-bold text-[#323338]">
                      {page.title}
                    </h1>
                    <p className="mt-2 text-sm text-[#676879]">
                      The {page.title.toLowerCase()} workspace will be built in
                      a future implementation step.
                    </p>
                  </div>
                )
              }
            />
          ))}
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
