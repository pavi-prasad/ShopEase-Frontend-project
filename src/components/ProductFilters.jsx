import React from 'react'


const ProductFilters = ({ sort, setSort, category, setCategory }) => {

  const categories = ["All Categories","electronics","jewelery","men's clothing","women's clothing"]

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-5">

      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-3 rounded-xl text-sm font-bold capitalize ${
              category === item
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-gray-200 text-blue-950'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-blue-950 outline-none"
        >
          <option value="default">Default Ordering</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

    </div>
  )
}

export default ProductFilters