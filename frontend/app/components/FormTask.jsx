"use client"

import { useState } from "react"

function FormTask() {
	const [title, setTitle] = useState("")
	const [description, setDescription] = useState("")

	const handleSubmit = async (e) => {
		e.preventDefault();
		console.log(title, description)
		// fetch
		const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}api/tasks/`, {
			method: "POST",
			body: JSON.stringify({title, description}),
			headers: {
				"Content-type": "application/json"
			}
		});

		const data = await res.json()
		console.log(data)
	}

  return (
	<div>
		<form onSubmit={handleSubmit}>
			<h1>añadir Tarea</h1>

			<label htmlFor="title">Title:</label>
			<input type="text" name="title" onChange={e => setTitle(e.target.value)}/>

			<label htmlFor="description">Description:</label>
			<textarea name="description" onChange={e => setDescription(e.target.value)}></textarea>

			<button>Save</button>

		</form>
	</div>
  )
}

export default FormTask