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

  const clubData = {
    "Premier League": ["Manchester United", "Liverpool", "Chelsea", "Arsenal", "Manchester City"],
    "La Liga": ["Real Madrid", "Barcelona", "Atletico Madrid", "Sevilla", "Valencia"],
    "Serie A": ["Juventus", "AC Milan", "Inter Milan", "Roma", "Napoli"],
    "Bundesliga": ["Bayern Munich", "Borussia Dortmund", "RB Leipzig", "Schalke 04", "Bayer Leverkusen"],
    "Ligue 1": ["PSG", "Lyon", "Marseille", "Monaco", "Lille"]
  };

  const intlCountries = ["Brazil", "Argentina", "France", "Germany", "Spain"];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 ease-in-out">

      {/* ===== TOP BAR ===== */}
      <div className={`flex items-center justify-between px-4 md:px-10 py-5 bg-gray-900 text-white transition-all duration-300 ease-in-out ${scrolled ? 'hidden md:hidden' : 'block' }`}>
        <div className="flex items-center justify-between w-full gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-gray-900 text-white w-80 p-2">
              <SheetHeader>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>

              <div className="mb-6 flex items-center gap-2">
                <img src="/Logo/logo.jpg" alt="Offside Jerseys" width={40} height={40} />
                <span className="text-2xl font-semibold">OFFSIDE JERSEYS</span>
              </div>

              <nav className="flex flex-col gap-1 text-xl">
                <Accordion type="multiple" className="w-full">
                  <AccordionItem value="club-jerseys" className="border-none">
                    <AccordionTrigger className="py-2.5 px-0 hover:bg-gray-800 transition-colors duration-200 flex items-center font-medium text-2xl">
                      <div className="min-w-[90%] text-left">CLUB JERSEYS</div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <Accordion type="multiple" className="w-full">
                        {Object.entries(clubData).map(([league, teams]) => (
                          <AccordionItem key={league} value={league.toLowerCase().replace(/\s/g, "-")} className="border-none">
                            <AccordionTrigger className="py-2 px-3 hover:bg-gray-700 transition-colors duration-200 flex items-center font-medium">
                              <div className="min-w-[90%] text-left">{league}</div>
                            </AccordionTrigger>
                            <AccordionContent className="p-0">
                              <Accordion type="multiple" className="w-full">
                                {teams.map((team) => (
                                  <AccordionItem key={team} value={team.toLowerCase().replace(/\s/g, "-")} className="border-none">
                                    <AccordionTrigger className="py-2 px-4 hover:bg-gray-700 transition-colors duration-200 flex items-center font-medium">
                                      <div className="min-w-[90%] text-left">{team}</div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-0 flex flex-col">
                                      <Link href="#" className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 min-w-[90%] text-left">
                                        Player Version
                                      </Link>
                                      <Link href="#" className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 min-w-[90%] text-left">
                                        Fan Version
                                      </Link>
                                    </AccordionContent>
                                  </AccordionItem>
                                ))}
                              </Accordion>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="intl-jerseys" className="border-none">
                    <AccordionTrigger className="py-2.5 px-0 hover:bg-gray-800 transition-colors duration-200 flex items-center font-medium text-2xl">
                      <div className="min-w-[90%] text-left">INTL. JERSEYS</div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <Accordion type="multiple" className="w-full">
                        {intlCountries.map((country) => (
                          <AccordionItem key={country} value={country.toLowerCase()} className="border-none">
                            <AccordionTrigger className="py-2 px-3 hover:bg-gray-700 transition-colors duration-200 flex items-center font-medium">
                              <div className="min-w-[90%] text-left">{country}</div>
                            </AccordionTrigger>
                            <AccordionContent className="p-0 flex flex-col">
                              <Link href="#" className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 min-w-[90%] text-left">
                                Player Version
                              </Link>
                              <Link href="#" className="py-2 px-5 hover:bg-gray-700 transition-colors duration-200 min-w-[90%] text-left">
                                Fan Version
                              </Link>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                  <Link href="/retros" className="min-w-[90%] text-left">RETROS</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                  <Link href="/f1" className="min-w-[90%] text-left">F1</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                  <Link href="/nba" className="min-w-[90%] text-left">NBA</Link>
                </Button>
                <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                  <Link href="/jackets" className="min-w-[90%] text-left">JACKETS/TRACKSUITS</Link>
                </Button>

                <div className="pt-4 border-t border-gray-700 mt-4 flex flex-col gap-1">
                  <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                    <Link href="/account" className="min-w-[90%] text-left">ACCOUNT</Link>
                  </Button>
                  <Button variant="ghost" asChild className="px-0 py-5 w-full justify-start hover:bg-gray-800 transition-colors duration-200 text-2xl">
                    <Link href="/cart" className="min-w-[90%] text-left">CART</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/Logo/logo.jpg"
              alt="Offside Jerseys"
              width={70}
              height={70}
              className="rounded-sm"
            />

            {/* <span className="hidden md:block text-2xl font-semibold">OFFSIDE JERSEYS</span> */}
          </Link>

          <div className="flex items-center md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setSearchOpen(!searchOpen)}>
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

          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <Button variant="ghost" size="icon" onClick={() => setSearchOpen(!searchOpen)}>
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
      <nav className="bg-gray-900 text-white hidden md:block transition-all ease-in-out">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <ul className="flex items-center gap-6 h-14 text-base font-medium">

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 focus:outline-none bg-transparent hover:bg-gray-800 px-2 py-1 transition-colors duration-200">
                  Club Jerseys <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-gray-800 text-white w-56 p-0 border-none rounded-none" align="start">
                {Object.entries(clubData).map(([league, teams]) => (
                  <DropdownMenuSub key={league}>
                    <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                      {league}
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="bg-gray-800 text-white p-0 border-none rounded-none">
                      {teams.map((team) => (
                        <DropdownMenuSub key={team}>
                          <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                            {team}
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
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 focus:outline-none bg-transparent hover:bg-gray-800 px-2 py-1 transition-colors duration-200">
                  Intl. Jerseys <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-gray-800 text-white w-56 p-0 border-none rounded-none" align="start">
                {intlCountries.map((country) => (
                  <DropdownMenuSub key={country}>
                    <DropdownMenuSubTrigger className="px-2 py-2 hover:bg-gray-700 transition-colors duration-200 rounded-none">
                      {country}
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
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/retros" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">Retros</Link>
            <Link href="/f1" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">F1</Link>
            <Link href="/nba" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">NBA</Link>
            <Link href="/jackets" className="px-2 py-1 hover:bg-gray-800 transition-colors duration-200">Jackets / Tracksuits</Link>

            {scrolled && (
              <div className="ml-auto flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setSearchOpen(!searchOpen)}>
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
