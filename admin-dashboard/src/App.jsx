import { useEffect, useState } from 'react'
import './App.css'
// Import scss
import "./assets/scss/app.scss"
import Dashboard from "./pages/Dashboard"
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import { fas } from '@fortawesome/free-solid-svg-icons'
import { library } from '@fortawesome/fontawesome-svg-core'
import Header from "./components/Layout/Header"
import Footer from "./components/Layout/Footer"
import SideBarContainer from "./components/Layout/SideBarContainer"
import Transactions from "./pages/Transactions";

library.add(fas)

const isDesktop = () => typeof window !== "undefined" && window.innerWidth >= 992

function App() {
  // Sidebar is open on desktop by default, tucked away on small screens.
  const [navOpen, setNavOpen] = useState(isDesktop)
  // Theme is persisted so your eyes stay happy between visits.
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light"
    return window.localStorage.getItem("wd-theme") || "light"
  })

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark")
    window.localStorage.setItem("wd-theme", theme)
  }, [theme])

  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen)
  }, [navOpen])

  const toggleNav = () => setNavOpen((v) => !v)
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"))
  const closeNavOnMobile = () => {
    if (!isDesktop()) setNavOpen(false)
  }

  return (
    <Router>
      <Header
        onToggleNav={toggleNav}
        onToggleTheme={toggleTheme}
        theme={theme}
      />
      <SideBarContainer onNavigate={closeNavOnMobile} />
      <div
        className="sidebar-overlay"
        onClick={closeNavOnMobile}
        aria-hidden="true"
      />
      <div className="main-content">
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
