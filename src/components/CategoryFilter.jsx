const CategoryFilter = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <button
        onClick={() => setSelectedCategory('All')}
        className={`px-4 py-2 rounded-lg ${
          selectedCategory === 'All'
            ? 'bg-[#bcd76a] text-white'
            : 'bg-white border'
        }`}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-lg ${
            selectedCategory === category
              ? 'bg-[#bcd76a] text-white'
              : 'bg-white border'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter