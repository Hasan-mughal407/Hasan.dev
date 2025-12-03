import { BrowserRouter } from "react-router-dom";
import Header from "./component/Header";
import AppRoutes from "./AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <AppRoutes />
    </BrowserRouter>
  );
}
