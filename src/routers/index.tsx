import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Index from "@/pages/Index";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        Component : Index
    },
    {
        path: "/about",
        Component : About
    },
    {
        path: "/contact",
        Component : Contact
    }
])
export default router;