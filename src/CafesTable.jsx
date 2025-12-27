import { useEffect, useState, useMemo } from "react";
import FilterCafes from "./FilterCafes.jsx";

const filterOptions = [
	{
		name: "Арбатская",
		code: "Arbat",
	},
	{
		name: "Александровский сад",
		code: "Alexanders Garden",
	},
	{
		name: "Московская",
		code: "Moscow",
	},
	{
		name: "Парк Культуры",
		code: "Culture",
	},
	{
		name: "Театральная",
		code: "Theater",
	},
];

export default function CafesTable() {
  const [listCafes, setListCafes] = useState([]);
  const [typeFilter, setTypeFilter] = useState("All");

  useEffect(() => {
    let isMounted = true;

    fetch("/cafes")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setListCafes(data.cafes);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCafes = useMemo(() => {
    if (typeFilter === "All") return listCafes;

    return listCafes.filter((cafe) => cafe.subwayCode === typeFilter);
  }, [listCafes, typeFilter]);

  return (
    <div className = "cafesTable">
      <FilterCafes
        filterOptions={filterOptions}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
      />

      <ul className="cardsList">
        {filteredCafes.map((cafe) => (
          <li className="card" key={cafe.id}>
            <img
              src={cafe.img || "https://placehold.co/150?text=No+Image"}
              alt={cafe.name}
            />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>Subway: {cafe.subwayCode}</p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
