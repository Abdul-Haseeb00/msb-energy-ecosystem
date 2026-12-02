import { Outlet } from "react-router-dom";
import AdminLayout from "./Components/Layouts/AdminLayout.jsx";

function App() {
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

export default App
