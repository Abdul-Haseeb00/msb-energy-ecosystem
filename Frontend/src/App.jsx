import { useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Outlet } from "react-router-dom"
import MainLayout from "./Layouts/Layout.jsx"
import LoginModal from "./Components/Modals/LoginModal.jsx"
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [loginModalOpen, setLoginModalOpen] = useState(false)

  useEffect(() => {
    if (searchParams.get('showLogin') === 'true') {
      setLoginModalOpen(true)
      searchParams.delete('showLogin')
      setSearchParams(searchParams, { replace: true })
    }
  }, [searchParams, setSearchParams])

  return (
    <>
      <ScrollToTop />
      <MainLayout>
        {/* Outlet renders the matched child route with fade-in */}
        <div className="route-page">
          <Outlet />
        </div>
      </MainLayout>
      {loginModalOpen && (
        <LoginModal onClose={() => setLoginModalOpen(false)} />
      )}
    </>
  )
}

export default App