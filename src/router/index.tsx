import {
  createBrowserRouter,
} from "react-router-dom";

import Layout from "../components/layout";

import ProductsPage from "../pages/productspage";
import ProductDetailsPage from "../pages/productsdetails";
import ContactPage from "../pages/contact";
import CartPage from "../pages/cart";

export const router =
  createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <ProductsPage />,
        },
        {
          path: "products/:id",
          element: <ProductDetailsPage />,
        },
        {
          path: "contact",
          element: <ContactPage />,
        },
        {
           path: "cart",
          element: <CartPage />,
        },
      ],
    },
  ]);