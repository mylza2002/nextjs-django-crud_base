async function loadTasks() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}api/tasks/`)
  const tasks = await res.json()

  return tasks
}

async function ListTask() {
  const tasks = await loadTasks()
  console.log(tasks)

  return (
    <div>
      <h1>Lista de tareas</h1>
      {tasks.map(task => (
        <div key={task.id}>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  )
}

export default ListTask