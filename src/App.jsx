import Layout from './components/Layout'
import StandardsGrid from './components/StandardsGrid'
import HomePage from './components/HomePage'

function App() {
  return (
    <Layout >
      {/* This content is passed as "children" to the Layout */}
      <HomePage />
      <div className="bg-slate-50 border-t border-slate-200">
        <StandardsGrid />
      </div>
    </Layout>
  )
}

export default App