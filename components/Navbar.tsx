"use client";
import { Pencil, Terminal } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

function Navbar() {
  const pathName = usePathname();

  return (
    <header className="bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto p-8 flex items-center justify-between">
        <Link className="flex items-center space-x-2" href={"/"}>
          <Terminal className="h-8 w-8 text-accent" />
          <span className="text-3xl font-bold font-mono text-foreground">
            Backora
          </span>
        </Link>

        <div className="flex items-center space-x-3 text-white">
          {pathName !== "/explore" && (
            <Link href={"/explore"}>
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 cursor-pointer"
              >
                Explore
              </Button>
            </Link>
          )}
          {pathName !== "/create" && (
            <Link href={"/create"}>
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 cursor-pointer"
              >
                <Pencil />
                Contribute
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
