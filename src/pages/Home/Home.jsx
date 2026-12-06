import Categories from "../../components/home-components/categories/Categories";
import Distinct from "../../components/home-components/Distinct/Distinct";
import Hero from "../../components/home-components/Hero/Hero";
import Latest from "../../components/home-components/latest/Latest";
import Login from "../../components/home-components/login/Login";



export default function Home() {
  return (
    <>
      <Hero/>
      <Distinct/>
      <Categories/>
      <Latest/>
      <Login/>
    </>
  );
}
