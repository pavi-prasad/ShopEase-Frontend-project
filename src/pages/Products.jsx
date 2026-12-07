import React, { useContext, useEffect, useState } from 'react'
import ProductContext from '../contexts/ProductContext'
import ProductCard from '../components/ProductCard'
import ThemeContext from '../contexts/ThemeContext'
import SearchBar from '../components/SearchBar'
import ProductFilters from '../components/ProductFilters'

const Products = () => {
  const { darkmode } = useContext(ThemeContext)
  const { fetchProducts, products } = useContext(ProductContext)

  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("default")
  const [category, setCategory] = useState("All Categories")

  useEffect(() => {
    fetchProducts()
  }, [])


  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === "All Categories" ||
      product.category === category

    return matchesSearch && matchesCategory
  })

  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    )
  } else if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    )
  }

  return (
    <div className={`p-6 min-h-screen ${
      darkmode ? 'bg-gray-900' : 'bg-[#f8fafc]'
    }`}>
      <div className={`flex justify-between items-center gap-2 mx-10
      ${
        darkmode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-blue-950"
      }`}>
          <h1 className="text-3xl font-bold ">
        Product <span className="text-amber-600">Catalog</span>
      </h1>

      <SearchBar search={search} setSearch={setSearch} />
      </div>

      

      <ProductFilters
        sort={sort}
        setSort={setSort}
        category={category}
        setCategory={setCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 text-lg">
          No products found!
        </p>
      )}

    </div>
  )
}

export default Products