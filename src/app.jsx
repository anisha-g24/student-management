import { createRoot } from 'react-dom/client'
import './app.css'

const tech = 'React and Vite!'

function App(){
    return(
        <h1 className="font-mono text-4x1">Hello {tech}</h1>
    )
}

const app = document.getElementById('app')
const root = createRoot(app)

root.render(<App/>)