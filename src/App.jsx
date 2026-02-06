import { useState, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import { Loading } from './components/Loading'
import { ContextProvider } from './components/ContextProvider'
import { RecoilRoot } from 'recoil'
import { TodoPage } from './pages/TodoPage'
import { TodoIdPage } from './pages/TodoIdPage'
const SigninPage = lazy(() => import('./pages/SigninPage'))

function App() {
  return <>
    <RecoilRoot>
      <ContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signin" element={<Suspense fallback={Loading()}> <SigninPage /> </Suspense>} />
            <Route path='/todo/' element={<TodoPage/>}/>
            <Route path='/todo/:id' element={<TodoIdPage/>}/>
          </Routes>
        </BrowserRouter>
      </ContextProvider>
    </RecoilRoot>
  </>
}

export default App
