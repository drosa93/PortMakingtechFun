import type { Route } from '../about/+types';
import { Outlet } from 'react-router'

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly-dev" },
    { name: "description", content: "Custom Website Development" },
  ];
}

export default function MainLayout() {
  return (
    <>
   <section className="max-w-6xl mx-auto px-6 my-8">
    <Outlet/>
   </section>
    </>
  )
}
