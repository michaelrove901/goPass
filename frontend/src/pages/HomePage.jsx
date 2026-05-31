import { useEffect, useMemo, useState } from 'react';
import { EmptyState } from '../components/EmptyState.jsx';
import { ProjectForm } from '../components/ProjectForm.jsx';
import { ProjectOverview } from '../components/ProjectOverview.jsx';
import { ProjectList } from '../components/ProjectList.jsx';
import { ProjectStats } from '../components/ProjectStats.jsx';
import { Spinner } from '../components/Spinner.jsx';
import { TaskBoard } from '../components/TaskBoard.jsx';
import { TaskFilters } from '../components/TaskFilters.jsx';
import { TaskForm } from '../components/TaskForm.jsx';
import { TaskTable } from '../components/TaskTable.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { useAsyncAction } from '../hooks/useAsyncAction.js';
import { projectService } from '../services/projectService.js';
import { taskService } from '../services/taskService.js';

function buildSummary(tasks) {
  const total = tasks.length;
  const todo = tasks.filter((task) => task.status === 'TODO').length;
  const inProgress = tasks.filter((task) => task.status === 'IN_PROGRESS').length;
  const done = tasks.filter((task) => task.status === 'DONE').length;
  const critical = tasks.filter((task) => task.priority === 'CRITICAL').length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);

  return { total, todo, inProgress, done, critical, progress };
}

export function HomePage() {
  const { showMessage } = useAppContext();
  const [projects, setProjects] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [statusLoadingId, setStatusLoadingId] = useState('');

  const createProjectAction = useAsyncAction(projectService.createProject);
  const createTaskAction = useAsyncAction(taskService.createTask);
  const updateTaskStatusAction = useAsyncAction(taskService.updateTaskStatus);

  async function loadProjects() {
    const data = await projectService.getProjects();
    setProjects(data);
  }

  async function loadTasks() {
    const data = await taskService.getTasks({});
    setAllTasks(data);
  }

  async function loadPage() {
    setPageLoading(true);
    setPageError('');

    try {
      await Promise.all([loadProjects(), loadTasks()]);
    } catch (error) {
      setPageError(error.message || 'No fue posible cargar la informacion');
    } finally {
      setPageLoading(false);
    }
  }

  useEffect(() => {
    loadPage();
  }, []);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  );

  const taskSummaryByProject = useMemo(() => {
    return projects.reduce((acc, project) => {
      acc[project.id] = buildSummary(allTasks.filter((task) => task.projectId === project.id));
      return acc;
    }, {});
  }, [projects, allTasks]);

  const portfolioSummary = useMemo(() => buildSummary(allTasks), [allTasks]);

  const visibleTasks = useMemo(() => {
    return allTasks.filter((task) => {
      if (selectedProjectId && task.projectId !== selectedProjectId) {
        return false;
      }

      if (filters.status && task.status !== filters.status) {
        return false;
      }

      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }

      return true;
    });
  }, [allTasks, selectedProjectId, filters]);

  const currentSummary = selectedProject
    ? taskSummaryByProject[selectedProject.id] || buildSummary([])
    : portfolioSummary;

  async function handleCreateProject(payload) {
    const project = await createProjectAction.execute(payload);
    await loadProjects();
    setSelectedProjectId(project.id);
    showMessage('success', 'Proyecto creado correctamente');
  }

  async function handleCreateTask(payload) {
    await createTaskAction.execute(payload);
    await loadTasks();
    setSelectedProjectId(payload.projectId);
    showMessage('success', 'Tarea creada correctamente');
  }

  async function handleAdvanceStatus(taskId, status) {
    setStatusLoadingId(taskId);

    try {
      await updateTaskStatusAction.execute(taskId, { status });
      await loadTasks();
      showMessage('success', 'Estado de tarea actualizado');
    } finally {
      setStatusLoadingId('');
    }
  }

  if (pageLoading) {
    return <Spinner label="Cargando proyectos y tareas..." />;
  }

  if (pageError) {
    return <EmptyState title="No se pudo cargar la prueba" description={pageError} />;
  }

  return (
    <section className="workspace-grid">
      <aside className="content-stack">
        <ProjectList
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSelect={setSelectedProjectId}
          taskSummaryByProject={taskSummaryByProject}
        />
        <ProjectForm onSubmit={handleCreateProject} loading={createProjectAction.loading} />
        <TaskForm
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSubmit={handleCreateTask}
          loading={createTaskAction.loading}
        />
      </aside>

      <div className="content-stack">
        <ProjectOverview
          selectedProject={selectedProject}
          portfolioSummary={portfolioSummary}
          projectSummary={currentSummary}
        />
        <ProjectStats summary={currentSummary} />
        <TaskFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ status: '', priority: '' })}
          selectedProject={selectedProject}
        />
        <TaskBoard tasks={visibleTasks} onAdvanceStatus={handleAdvanceStatus} statusLoadingId={statusLoadingId} />
        <TaskTable tasks={visibleTasks} />
      </div>
    </section>
  );
}
