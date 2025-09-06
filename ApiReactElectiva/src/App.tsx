import './App.css'
import Index from './pages/index'

function App() {

  return (
    <>
      <div className="container"> 
        <div className="row">
          <div className="col-12 mb-3 text-center text-primary fw-bold">
            <h1>API React Clima</h1>
          </div>
          <div className="col-12">
            <Index />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
