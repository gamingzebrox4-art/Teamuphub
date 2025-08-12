import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchTeams } from '../slices/teamsSlice'
import { fetchProjects } from '../slices/projectsSlice'

export default function Dashboard() {
  const dispatch = useAppDispatch()
  const teams = useAppSelector((s) => s.teams)
  const projects = useAppSelector((s) => s.projects)

  useEffect(() => {
    dispatch(fetchTeams())
    dispatch(fetchProjects())
  }, [dispatch])

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="card">
        <h3 className="font-semibold">My Teams</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{teams.ids.length} teams</p>
      </div>
      <div className="card">
        <h3 className="font-semibold">Open Projects</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{projects.ids.length} projects</p>
      </div>
      <div className="card">
        <h3 className="font-semibold">Actions</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">Create a team or post a project.</p>
      </div>
    </div>
  )
}