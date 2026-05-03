import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Appointments } from './pages/Appointments'
import { CitizenCorner } from './pages/CitizenCorner'
import { Contact } from './pages/Contact'
import { DepartmentDetail } from './pages/DepartmentDetail'
import { Departments } from './pages/Departments'
import { DoctorDetail } from './pages/DoctorDetail'
import { Doctors } from './pages/Doctors'
import { Documents } from './pages/Documents'
import { Emergency } from './pages/Emergency'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { News } from './pages/News'
import { NotFound } from './pages/NotFound'
import { PatientPortal } from './pages/PatientPortal'
import { Schemes } from './pages/Schemes'
import { Search } from './pages/Search'
import { Staff } from './pages/Staff'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="departments" element={<Departments />} />
        <Route path="departments/:slug" element={<DepartmentDetail />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/:id" element={<DoctorDetail />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="patient-portal" element={<PatientPortal />} />
        <Route path="emergency" element={<Emergency />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="staff" element={<Staff />} />
        <Route path="schemes" element={<Schemes />} />
        <Route path="documents" element={<Documents />} />
        <Route path="citizen" element={<CitizenCorner />} />
        <Route path="news" element={<News />} />
        <Route path="search" element={<Search />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
