import FormTask from "./components/FormTask"
import ListTask from "./components/ListTask"

function Home() {
  return (
    <article className="">

      <h1>Tasks App</h1>
      <section className="flex flex-col items-center gap-6 p-7">
        <FormTask></FormTask>
        <ListTask></ListTask>
      </section>
    </article>
  )
}

export default Home