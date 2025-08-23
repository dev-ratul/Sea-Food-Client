
import { getServerSession } from "next-auth";
import Hero from "./conponents/Hero";
import HomeProoductsSec from "./conponents/HomeProoductsSec";
import {  authOptions } from "./api/auth/[...nextauth]/route";



export default async function Home() {
  const sessionOption= await getServerSession(authOptions)
  return (
    <div>

      <Hero></Hero>
      <HomeProoductsSec></HomeProoductsSec>

      {JSON.stringify(sessionOption)}

    </div>
  );
}
