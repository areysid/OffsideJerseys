"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
  CommandGroup,
  CommandEmpty,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  ChevronDown,
} from "lucide-react";

export default function MainNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 ease-in-out">
      {/* ===== TOP BAR ===== */}
      <div className={`flex items-center justify-between px-4 md:px-10 py-4 bg-gray-900 text-white transition-all duration-300 ease-in-out ${scrolled ? 'hidden md:hidden' : 'block'}`}>
        {/* Mobile: Hamburger + Logo + Search */}
        <div className="flex items-center justify-between w-full gap-3">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="bg-gray-900 text-white w-80 p-2"
            >
              <SheetHeader>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>

              {/* Logo inside mobile menu */}
              <div className="mb-6 flex items-center gap-2">
                <Image
                  src="/logo.jpg"
                  alt="Offside Jerseys"
                  width={40}
                  height={40}
                />
                <span className="text-2xl font-semibold">OFFSIDE JERSEYS</span>
              </div>

              {/* Mobile nav links */}
              <nav className="flex flex-col gap-1 text-xl">
                <Accordion type="multiple" className="w-full">
                  {/* Club Jerseys */}
                  <AccordionItem value="club-jerseys" className="border-none">
                    <AccordionTrigger className="py-2 px-0 hover:bg-gray-800 transition-colors duration-200 flex justify-start items-center font-medium">
                      Club Jerseys
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <Accordion type="multiple" className="w-full">
                        {/* Premier League */}
                        <AccordionItem value="premier-league" className="border-none">
                          <AccordionTrigger className="py-2 px-3 hover:bg-gray-700 transition-colors duration-200 flex justify-start items-center font-medium">
                            Premier League
                          </AccordionTrigger>
                          <AccordionContent className="p-0">
                            <Accordion type="multiple" className="w-full">
                              {/* Manchester United */}
                              <AccordionItem value="manchester-united" className="border-none">
                                <AccordionTrigger className="py-2 px-4 hover:bg-gray-700 transition-colors duration-200 flex justify-start items-center font-medium">
                                  Manchester United
                                </AccordionTrigger>
                                <AccordionContent className="p-0 flex flex-col">
                                  <Link
                                    href="#"
                                    className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 text-left"
                                  >
                                    Player Version
                                  </Link>
                                  <Link
                                    href="#"
                                    className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 text-left"
                                  >
                                    Fan Version
                                  </Link>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Intl. Jerseys */}
                  <AccordionItem value="intl-jerseys" className="border-none">
                    <AccordionTrigger className="py-2 px-0 hover:bg-gray-800 transition-colors duration-200 flex justify-start items-center font-medium">
                      Intl. Jerseys
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <Accordion type="multiple" className="w-full">
                        {/* Brazil */}
                        <AccordionItem value="brazil" className="border-none">
                          <AccordionTrigger className="py-2 px-3 hover:bg-gray-700 transition-colors duration-200 flex justify-start items-center font-medium">
                            Brazil
                          </AccordionTrigger>
                          <AccordionContent className="p-0 flex flex-col">
                            <Link
                              href="#"
                              className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 text-left"
                            >
                              Player Version
                            </Link>
                            <Link
                              href="#"
                              className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 text-left"
                            >
                              Fan Version
                            </Link>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                {/* Plain Links */}
                <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                  <Link href="/retros">Retros</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                  <Link href="/f1">F1</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                  <Link href="/nba">NBA</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                  <Link href="/jackets">Jackets / Tracksuits</Link>
                </Button>

                <div className="pt-4 border-t border-gray-700 mt-4 flex flex-col gap-1">
                  <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                    <Link href="/account">Account</Link>
                  </Button>
                  <Button variant="ghost" asChild className="px-0 py-2 w-full justify-start hover:bg-gray-800 transition-colors duration-200">
                    <Link href="/cart">Cart</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.jpg"
              alt="Offside Jerseys"
              width={56}
              height={56}
              className="rounded-sm"
            />
            <span className="hidden md:block text-2xl font-semibold">
              OFFSIDE JERSEYS
            </span>
          </Link>

          {/* Search */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="w-5 h-5" />
            </Button>
            {searchOpen && (
              <div className="absolute right-0 top-20 mt-2 w-72 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
                <Command>
                  <CommandInput placeholder="Search jerseys, players, teams..." />
                  <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Suggestions">
                      <CommandItem>Manchester United</CommandItem>
                      <CommandItem>Real Madrid</CommandItem>
                      <CommandItem>Argentina</CommandItem>
                    </CommandGroup>
                  </CommandList>
                </Command>
              </div>
            )}
          </div>

          {/* Desktop: Search, Cart, Account */}
          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search className="w-5 h-5" />
              </Button>
              {searchOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
                  <Command>
                    <CommandInput placeholder="Search jerseys, players, teams..." />
                    <CommandList>
                      <CommandEmpty>No results found.</CommandEmpty>
                      <CommandGroup heading="Suggestions">
                        <CommandItem>Manchester United</CommandItem>
                        <CommandItem>Real Madrid</CommandItem>
                        <CommandItem>Argentina</CommandItem>
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </div>
              )}
            </div>

            <Button variant="ghost" size="icon" asChild>
              <Link href="/cart">
                <ShoppingCart className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <User className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ===== SECONDARY NAV (STICKY, DESKTOP ONLY) ===== */}
      <nav className="bg-gray-900 text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <ul className="flex items-center gap-6 h-16 text-base font-medium">
            {/* Club Jerseys */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 focus:outline-none bg-transparent hover:bg-gray-800 px-2 py-1 transition-colors duration-200">
                  Club Jerseys <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="bg-gray-800 text-white w-56 p-0 border-none rounded-none"
                align="start"
              >
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                    Premier League
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-gray-800 text-white p-0 border-none rounded-none">
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                        Manchester United
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent className="bg-gray-800 text-white border-none rounded-none">
                        <DropdownMenuItem className="px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                          Player Version
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                          Fan Version
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Intl Jerseys */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 focus:outline-none bg-transparent hover:bg-gray-800 px-2 py-1 transition-colors duration-200">
                  Intl. Jerseys <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="bg-gray-800 text-white w-56 p-0 border-none rounded-none"
                align="start"
              >
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                    Brazil
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-gray-800 text-white border-none rounded-none">
                    <DropdownMenuItem className="px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                      Player Version
                    </DropdownMenuItem>
                    <DropdownMenuItem className="px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                      Fan Version
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Plain Links */}
            <Link href="/retros" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">
              Retros
            </Link>
            <Link href="/f1" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">
              F1
            </Link>
            <Link href="/nba" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">
              NBA
            </Link>
            <Link href="/jackets" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">
              Jackets / Tracksuits
            </Link>

            {/* Right Side (Scrolled) */}
            {scrolled && (
              <div className="ml-auto flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchOpen(!searchOpen)}
                >
                  <Search className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/cart">
                    <ShoppingCart className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}