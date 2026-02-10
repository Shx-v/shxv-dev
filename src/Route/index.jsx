import { lazy, Suspense } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Layout } from "../Layout";
import SplitSpinner from "../Component/Loader";

const HomePage = lazy(() => import("../Page/Home/Home"));

export const routes = [
  {
    element: (
      <Suspense fallback={<SplitSpinner />}>
        <Layout>
          <Outlet />
        </Layout>
      </Suspense>
    ),
    path: "*",
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "*",
        element: <div>Page Not Found</div>,
      },
    ],
  },
];
