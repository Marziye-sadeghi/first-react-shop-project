import {
  Outlet,
  Link,
} from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav>
        <Link to="/">محصولات</Link>
        {" | "}
        <Link to="/contact">
          ارتباط با ما
        </Link>
        {" | "}
        <Link to="/cart">
        سبد خرید
        </Link>
      </nav>

      <hr />

      <Outlet />
    </>
  );
}