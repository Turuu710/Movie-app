"use client";
import useSWR from "swr";
import { useRouter, usePathname } from "next/navigation";

import { use } from "react";

import { ChangeEvent, useState } from "react";
import { ArrowUpIcon, Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { fetcher } from "../searchValue/fetcher";
import { SeeMovie } from "./SeeMovie";

export const Hailt = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { push } = useRouter();
  const { data, isLoading, error } = useSWR(
    searchTerm
      ? `${process.env.NEXT_PUBLIC_MY_API_URL}/search/movie?query=${searchTerm}&language=en-US&page=1`
      : null,
    fetcher
  );
  console.log(data);

  const searchedResults = data?.results || [];
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    push(`?query=${event.target.value}`);
  };
  return (
    <div>
      <InputGroup className="w-94.75 h-9 border justify-center items-center rounded-md px-2">
        <InputGroupInput
          placeholder="Search..."
          onChange={handleInputChange}
          value={searchTerm}
          className="relative"
        />
        {searchTerm && (
          <SeeMovie
            setSearchTerm={setSearchTerm}
            data={searchedResults}
            isLoading={isLoading}
            searchedResults={searchedResults}
            searchTerm={searchTerm}
          />
        )}
        <InputGroupAddon>
          {isLoading}
          <Search />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};
