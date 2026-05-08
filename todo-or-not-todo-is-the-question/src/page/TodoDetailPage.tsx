import TodoDetail from '../components/common/TodoDetail'

const TodoDetailPage = () => {
  return (
    // Fixed: "min h-screen" → "min-h-screen"
    <main className='min-h-screen bg-background'>
      <TodoDetail/>
    </main>
  )
}

export default TodoDetailPage