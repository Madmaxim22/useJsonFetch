import './App.css'
import DataViewer from './components/DataViewer.tsx'

function App() {
  return (
    <main className="app">
      <h1>Демонстрация useJsonFetch</h1>

      <DataViewer
        title="Успешный запрос"
        url="https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json"
      />

      <DataViewer
        title="Запрос с ошибкой"
        url="https://example.com/wrong-url"
      />

      <DataViewer title="Состояние загрузки" url="https://httpbin.org/delay/3" />
    </main>
  )
}

export default App
