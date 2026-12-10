import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import InviteBuilderForm from './InviteBuilderForm'

createRoot(document.getElementById('root')!).render(<StrictMode><InviteBuilderForm /></StrictMode>)
