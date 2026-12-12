
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Contacts from "./pages/Contacts";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";
import EditTask from "./pages/EditTask";
import AddContact from "./pages/AddContact";
import EditContact from "./pages/EditContact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Task Routes */}
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/new" element={<AddTask />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/tasks/edit/:id" element={<EditTask />} />

            {/* Contact Routes */}
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/contacts/new" element={<AddContact />} />
            <Route path="/contacts/edit/:id" element={<EditContact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
