import App from "@/App";
import Tasks from "@/pages/tasks";
// import Tasks from "@/pages/Tasks";
// import User from "@/pages/User";

import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        // Component: User,
      },
      {
        path: "user",
        // Component: User,
      },
      {
        path: "tasks",
        Component: Tasks,
      },
    ],
  },
]);
export default router;
