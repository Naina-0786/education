import StudentForm from "./page";
import { Routes, Route, BrowserRouter } from "react-router-dom"
import { Dashboard } from "./page/admin/admin";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentForm />} />
          <Route path="/admin" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>

    </>
  );
};
export default App;