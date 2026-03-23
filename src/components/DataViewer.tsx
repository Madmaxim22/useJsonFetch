import useJsonFetch from '../hooks/useJsonFetch.ts';

type DataViewerProps = {
  title: string
  url: string
}

export default function DataViewer({ title, url }: DataViewerProps) {
  const [data, loading, error] = useJsonFetch(url)

  return (
    <section className="card">
      <h2>{title}</h2>
      <p className="url">{url}</p>
      {loading && <p className="loading">Загрузка...</p>}
      {error && <p className="error">Ошибка: {error.message}</p>}
      {!loading && !error && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </section>
  )
}