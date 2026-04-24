import { RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import router from "./router.tsx";
import { ThemeProvider } from "./context/Themeprovider.tsx";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <RouterProvider router={router}></RouterProvider>
  </ThemeProvider>
);
