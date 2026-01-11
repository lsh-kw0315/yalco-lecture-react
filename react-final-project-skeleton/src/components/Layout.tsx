import type { ChildrenProps } from "../types";
import styles from "./Layout.module.css";
import Navbar from "./NavBar";

const Layout = ({ children }: ChildrenProps) => {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>{children}</main>
    </div>
  );
};

export default Layout;
