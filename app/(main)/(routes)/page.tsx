import Appbar from "@/components/ui/Appbar";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Appbar />
      <div className="">
        <p className="text-3xl font-bold text-indigo-500">
          Hello Guild Members
        </p>
        <Button>Click me</Button>
      </div>
    </div>
  );
}
