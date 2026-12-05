import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import Pagination from "./Pagination";

const LIMIT = 10;

export default function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(4);
  const [totalPage, setTotalPage] = useState(0);

  useEffect(
    function () {
      async function fetchProducts() {
        setIsLoading(true);
        try {
          const res = await fetch(
            `https://dummyjson.com/products?limit=${LIMIT}&skip=${page * LIMIT}`,
          );

          const data = await res.json();
          console.log(data);

          const totalPages = Math.ceil(data.total / LIMIT);

          setProducts(data.products);
          setTotalPage(totalPages);
        } catch (err) {
          console.log(err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchProducts();
    },
    [page],
  );

  return (
    <div>
      <ul className="products">
        {products?.map(({ thumbnail, title }, idx) => (
          <li className="product" key={idx}>
            <img src={thumbnail} alt="" />
            <p>{title}</p>
          </li>
        ))}
      </ul>
      <Pagination
        page={page + 1}
        totalPages={totalPage}
        onPageChage={setPage}
      />
    </div>
  );
}
