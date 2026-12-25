import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import HomeView from './components/HomeView'
import ManagerRegister from './components/ManagerRegister'
import LoginView from './components/LoginView'
import HRDashboard from './components/HRDashboard'
import EmployeeManagementView from './components/EmployeeManagementView'
import Alert from './components/Alert'
import { getAllEmployees } from './api/employeeApi'
import { getErrorMessage } from './utils/errors'
import {
  getCurrentSession,
  getAllManagers,
  logout,
  loginWithGoogle,
} from './services/authService'

// Persistent refined aurora background across all pages
function SpaceBg() {
  const orbs = [
    { color: '#6366f1', size: 420, top: '-8%', left: '-6%', delay: '0s', dur: '14s' },
    { color: '#06b6d4', size: 360, top: '52%', left: '72%', delay: '2s', dur: '16s' },
    { color: '#8b5cf6', size: 300, top: '18%', left: '76%', delay: '1s', dur: '18s' },
    { color: '#0ea5e9', size: 260, top: '68%', left: '8%', delay: '3s', dur: '15s' },
  ]
  return (
    <div className="global-space-bg" aria-hidden="true">
      {orbs.map((o, i) => (
        <div
          key={i}
          className="space-orb"
          style={{
            width: o.size,
            height: o.size,
            top: o.top,
            left: o.left,
            background: o.color,
            animationDelay: o.delay,
            animationDuration: o.dur,
          }}
        />
      ))}
      <div className="space-grid-overlay" />
    </div>
  )
}

export default function App() {
  const getInitialView = () => {
    const hash = window.location.hash.replace('#', '')
    if (['home', 'register', 'login', 'dashboard', 'employees'].includes(hash)) {
      return hash
    }
    return 'home'
  }

  const [activeView, setActiveView] = useState(getInitialView)
  const [currentUser, setCurrentUser] = useState(() => getCurrentSession())
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [listError, setListError] = useState('')
  const [notice, setNotice] = useState(null)
  const [prefillEmail, setPrefillEmail] = useState('')

  function handleNavigate(view) {
    setActiveView(view)
    window.location.hash = view
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    function onHashChange() {
      const hash = window.location.hash.replace('#', '')
      if (['home', 'register', 'login', 'dashboard', 'employees'].includes(hash)) {
        setActiveView(hash)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (notice?.type !== 'success') return
    const timer = setTimeout(() => setNotice(null), 6000)
    return () => clearTimeout(timer)
  }, [notice])

  const loadEmployees = useCallback(async () => {
    setLoading(true)
    setListError('')
    try {
      const data = await getAllEmployees()
      setEmployees(data)
    } catch (err) {
      setListError(getErrorMessage(err, 'load employees from server'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadEmployees() }, [loadEmployees])

  function handleRegisterSuccess(newManager, emailStatus) {
    let emailNote = ''
    if (emailStatus?.success) {
      emailNote = ` 📧 Welcome confirmation email sent to ${newManager.gmail}!`
    } else if (emailStatus?.isConfigMissing) {
      emailNote = ` (To deliver live Gmail messages, add your EmailJS Public Key & Template ID in .env).`
    }
    setNotice({
      type: 'success',
      text: `Manager "${newManager.name}" registered successfully!${emailNote} Please sign in with your credentials.`,
    })
    setPrefillEmail(newManager.gmail)
    handleNavigate('login')
  }

  function handleLoginSuccess(session, targetView) {
    setCurrentUser(session)
    setNotice({
      type: 'success',
      text: `Welcome back, ${
        session?.role === 'hr' ? 'HR Admin' : session?.user?.name || 'Manager'
      }!`,
    })
    if (targetView) {
      handleNavigate(targetView)
    } else if (session?.role === 'hr') {
      handleNavigate('dashboard')
    } else {
      handleNavigate('employees')
    }
  }

  async function handleGoogleLogin(profile) {
    try {
      const session = await loginWithGoogle(profile)
      setCurrentUser(session)
      setNotice({ type: 'success', text: `Welcome, ${profile?.name || 'Manager'}! Signed in with Google.` })
      handleNavigate('employees')
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Google Sign-In failed.' })
    }
  }

  function handleLogout() {
    logout()
    setCurrentUser(null)
    setNotice({ type: 'info', text: 'You have been logged out safely.' })
    handleNavigate('home')
  }

  return (
    <div className="app-root">
      {/* Persistent space cosmos background — shown on ALL pages */}
      <SpaceBg />

      {/* Navbar — glassmorphism on top of space bg */}
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Page content — rendered above the space bg */}
      <div className="app-page-wrapper">
        {/* Global notices */}
        {notice && (
          <div className="global-notice-wrap">
            <Alert type={notice.type} onClose={() => setNotice(null)}>
              {notice.text}
            </Alert>
          </div>
        )}

        {/* View 1: Home */}
        {activeView === 'home' && (
          <HomeView onNavigate={handleNavigate} currentUser={currentUser} />
        )}

        {/* View 2: Register */}
        {activeView === 'register' && (
          <ManagerRegister
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => handleNavigate('login')}
            onGoogleLogin={handleGoogleLogin}
          />
        )}

        {/* View 3: Login */}
        {activeView === 'login' && (
          <LoginView
            prefillEmail={prefillEmail}
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => handleNavigate('register')}
            onGoogleLogin={handleGoogleLogin}
          />
        )}

        {/* View 4: HR Dashboard */}
        {activeView === 'dashboard' && (
          <HRDashboard
            currentUser={currentUser}
            employees={employees}
            loadingEmployees={loading}
            onRefreshEmployees={loadEmployees}
            onHrLoginSuccess={(session) => handleLoginSuccess(session, 'dashboard')}
          />
        )}

        {/* View 5: Employee Management */}
        {activeView === 'employees' && (
          <EmployeeManagementView
            currentUser={currentUser}
            employees={employees}
            loading={loading}
            listError={listError}
            loadEmployees={loadEmployees}
            onNavigate={handleNavigate}
          />
        )}
      </div>
    </div>
  )
}
